/**
 * FLYHOST — Système de notifications temps réel
 * Inclure dans les pages avec : <script src="/notifications.js"></script>
 * Nécessite : un élément #notif-badge dans le topbar
 */
(function () {
    'use strict';

    const POLL_INTERVAL = 30000; // 30 secondes
    let lastCount = 0;
    let toastQueue = [];
    let toastActive = false;

    // ─── Toast container ─────────────────────────────────────────────────────
    function ensureToastContainer() {
        if (document.getElementById('fh-toast-container')) return;
        const el = document.createElement('div');
        el.id = 'fh-toast-container';
        el.style.cssText = [
            'position:fixed', 'bottom:24px', 'right:24px', 'z-index:99999',
            'display:flex', 'flex-direction:column-reverse', 'gap:10px',
            'pointer-events:none', 'max-width:360px', 'width:calc(100% - 48px)'
        ].join(';');
        document.body.appendChild(el);
    }

    function showToast(msg, type = 'info', duration = 4500) {
        ensureToastContainer();
        const icons = {
            success: 'fa-circle-check',
            error: 'fa-circle-xmark',
            warning: 'fa-triangle-exclamation',
            info: 'fa-bell',
            coins: 'fa-coins'
        };
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#FACC15',
            coins: '#FACC15'
        };

        const toast = document.createElement('div');
        toast.style.cssText = [
            'background:rgba(14,14,19,0.97)',
            'border:1px solid rgba(250,204,21,0.18)',
            'border-left:3px solid ' + (colors[type] || '#FACC15'),
            'border-radius:12px',
            'padding:14px 16px',
            'display:flex', 'align-items:flex-start', 'gap:12px',
            'font-family:"Plus Jakarta Sans",sans-serif',
            'font-size:13px', 'color:#FAFAFA',
            'pointer-events:auto', 'cursor:pointer',
            'box-shadow:0 8px 32px rgba(0,0,0,0.5)',
            'transform:translateX(120%)',
            'transition:transform 0.35s cubic-bezier(0.4,0,0.2,1)',
            'max-width:100%'
        ].join(';');

        toast.innerHTML = `
            <i class="fas ${icons[type] || 'fa-bell'}" style="color:${colors[type] || '#FACC15'};margin-top:2px;flex-shrink:0;font-size:15px"></i>
            <div style="flex:1;min-width:0">
                <div style="font-weight:700;margin-bottom:2px">${escapeHtml(msg.title || 'Notification')}</div>
                ${msg.body ? `<div style="color:#A1A1AA;font-size:12px;line-height:1.4">${escapeHtml(msg.body)}</div>` : ''}
            </div>
            <button onclick="this.parentElement.remove()" style="background:none;border:none;color:#52525B;cursor:pointer;font-size:16px;line-height:1;flex-shrink:0;padding:0">&times;</button>
        `;

        if (msg.href) {
            toast.style.cursor = 'pointer';
            toast.querySelector('i')?.addEventListener('click', () => window.location.href = msg.href);
            toast.addEventListener('click', (e) => {
                if (e.target.tagName !== 'BUTTON') window.location.href = msg.href;
            });
        }

        document.getElementById('fh-toast-container').appendChild(toast);
        requestAnimationFrame(() => { toast.style.transform = 'translateX(0)'; });

        const tid = setTimeout(() => {
            toast.style.transform = 'translateX(120%)';
            setTimeout(() => toast.remove(), 400);
        }, duration);

        toast.querySelector('button').addEventListener('click', () => clearTimeout(tid));
    }

    function escapeHtml(str) {
        if (typeof str !== 'string') return '';
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    // ─── Notification badge ──────────────────────────────────────────────────
    function updateBadge(count) {
        // Support both id conventions used across pages
        const badge = document.getElementById('notif-badge') || document.getElementById('notifBadge');
        if (!badge) return;
        if (count > 0) {
            badge.textContent = count > 99 ? '99+' : count;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }

    // ─── Poll /api/notifications ─────────────────────────────────────────────
    async function fetchNotifications() {
        const token = localStorage.getItem('flyhost_token');
        if (!token) return;
        try {
            const res = await fetch('/api/notifications', {
                headers: { 'Authorization': 'Bearer ' + token }
            });
            if (!res.ok) return;
            const data = await res.json();
            if (!data.success) return;

            const notifs = data.notifications || [];
            const unread = notifs.filter(n => !n.read).length;

            // Show toasts only for new notifications
            if (unread > lastCount) {
                const newOnes = notifs.filter(n => !n.read).slice(0, unread - lastCount);
                newOnes.forEach(n => {
                    const typeMap = {
                        server_start: 'success', server_stop: 'warning',
                        deploy_done: 'success', deploy_fail: 'error',
                        low_coins: 'coins', new_message: 'info',
                        ban: 'error', reward: 'coins'
                    };
                    showToast(
                        { title: n.title || 'Notification', body: n.message, href: n.link },
                        typeMap[n.type] || 'info'
                    );
                    // Browser native notification (when tab is not focused)
                    if (document.hidden) {
                        sendBrowserNotif(n.title || 'FLYHOST', n.message || '', n.link || '/dashboard');
                    }
                });
            }
            lastCount = unread;
            updateBadge(unread);
        } catch (_) { /* silently ignore */ }
    }

    // ─── Mark all as read ────────────────────────────────────────────────────
    window.markNotificationsRead = async function () {
        const token = localStorage.getItem('flyhost_token');
        if (!token) return;
        try {
            await fetch('/api/notifications/read', {
                method: 'POST',
                headers: { 'Authorization': 'Bearer ' + token }
            });
            lastCount = 0;
            updateBadge(0);
        } catch (_) {}
    };

    // ─── Browser Push Permission ─────────────────────────────────────────────
    async function requestPushPermission() {
        if (!('Notification' in window)) return;
        if (Notification.permission === 'granted') return;
        if (Notification.permission === 'denied') return;
        if (localStorage.getItem('fh_push_dismissed')) return;
        // Show in-app prompt after 5 seconds
        setTimeout(() => {
            const token = localStorage.getItem('flyhost_token');
            if (!token) return;
            const banner = document.createElement('div');
            banner.id = 'fh-push-banner';
            banner.style.cssText = 'position:fixed;bottom:80px;right:24px;z-index:99997;background:rgba(14,14,19,0.98);border:1px solid rgba(250,204,21,0.3);border-radius:16px;padding:16px 18px;max-width:300px;box-shadow:0 16px 40px rgba(0,0,0,0.5);animation:slideUp 0.3s ease;display:flex;flex-direction:column;gap:12px;';
            banner.innerHTML = `<style>@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}</style>
            <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:36px;height:36px;border-radius:10px;background:rgba(250,204,21,0.15);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">🔔</div>
                <div>
                    <div style="font-weight:800;font-size:13px;color:#FAFAFA;">Activer les notifications</div>
                    <div style="font-size:11px;color:#71717A;margin-top:2px;">Reçois les alertes serveur en temps réel</div>
                </div>
            </div>
            <div style="display:flex;gap:8px;">
                <button onclick="window._enablePush()" style="flex:1;padding:9px;border-radius:10px;border:none;background:#FACC15;color:#09090B;font-weight:800;font-size:12px;cursor:pointer;font-family:inherit;">Activer</button>
                <button onclick="document.getElementById('fh-push-banner')?.remove();localStorage.setItem('fh_push_dismissed','1')" style="padding:9px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:none;color:#71717A;font-size:12px;cursor:pointer;font-family:inherit;">Plus tard</button>
            </div>`;
            document.body.appendChild(banner);
        }, 5000);
    }

    window._enablePush = async function () {
        document.getElementById('fh-push-banner')?.remove();
        try {
            const perm = await Notification.requestPermission();
            if (perm === 'granted') {
                localStorage.setItem('fh_push_enabled', '1');
                showToast({ title: '🔔 Notifications activées', body: 'Tu recevras les alertes en temps réel !' }, 'success', 3000);
            }
        } catch(_) {}
    };

    function sendBrowserNotif(title, body, url) {
        if (Notification.permission !== 'granted') return;
        if (!localStorage.getItem('fh_push_enabled')) return;
        try {
            const n = new Notification(title, { body, icon: '/favicon.ico', badge: '/favicon.ico' });
            if (url) n.onclick = () => { window.focus(); window.location.href = url; };
        } catch(_) {}
    }

    // ─── Public API ──────────────────────────────────────────────────────────
    window.FHNotif = { show: showToast, sendBrowserNotif };

    // ─── Init ────────────────────────────────────────────────────────────────
    document.addEventListener('DOMContentLoaded', () => {
        fetchNotifications();
        setInterval(fetchNotifications, POLL_INTERVAL);
        // Ask for push permission after a delay (only on dashboard/server pages)
        const push_pages = ['/dashboard', '/server', '/deploy'];
        if (push_pages.some(p => window.location.pathname.startsWith(p))) {
            requestPushPermission();
        }
    });

})();
