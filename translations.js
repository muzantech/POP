(function(w) {
    'use strict';

    const TRANSLATIONS = {
        fr: {
            // NAV
            'nav.dashboard': 'Dashboard',
            'nav.deploy': 'Déploiement',
            'nav.servers': 'Mes serveurs',
            'nav.profile': 'Mon Profil',
            'nav.payment': 'Paiement',
            'nav.shop': 'Boutique',
            'nav.marketplace': 'Marketplace',
            'nav.forum': 'Forum',
            'nav.chat': 'Chat',
            'nav.referral': 'Parrainage',
            'nav.history': 'Historique',
            'nav.docs': 'Documentation',
            'nav.pricing': 'Tarifs',
            'nav.logout': 'Déconnexion',
            'nav.login': 'Connexion',
            'nav.register': "S'inscrire",
            // INDEX PAGE
            'hero.title': 'Hébergez vos serveurs <em>en 30 sec.</em>',
            'hero.desc': 'Créez vos serveurs Minecraft, bots Discord et applications web en quelques clics. Gagnez des coins chaque jour pour renouveler sans payer.',
            'hero.cta.register': 'Créer un compte',
            'hero.cta.plans': 'Voir les plans',
            'hero.badge': '100% gratuit · Aucune carte requise',
            'hero.card.title': 'Statut infrastructure',
            'hero.card.network': 'Réseau',
            'hero.card.uptime': 'Uptime (30 jours)',
            'hero.card.latency': 'Latence',
            'hero.card.active': 'Serveurs actifs',
            'hero.card.users': 'Utilisateurs',
            'hero.card.operational': 'Opérationnel',
            'features.label': 'Pourquoi FLYHOST',
            'features.title': 'Tout ce dont vous avez besoin',
            'plans.label': 'Tarifs',
            'plans.title': 'Choisissez votre plan',
            'steps.label': 'Comment ça marche',
            'steps.title': 'Lancé en 3 étapes',
            'steps.1.title': 'Créez votre compte',
            'steps.1.desc': 'Inscription gratuite, aucune carte bancaire nécessaire. Recevez 10 coins de bienvenue immédiatement.',
            'steps.2.title': 'Choisissez un plan',
            'steps.2.desc': "Sélectionnez la RAM dont vous avez besoin. Uploadez votre bot ou projet — nous gérons l'infrastructure.",
            'steps.3.title': 'Déployez & profitez',
            'steps.3.desc': 'Votre serveur est actif en moins de 30 secondes. Console interactive, logs en direct, contrôle total.',
            'stats.label': 'En chiffres',
            'stats.title': 'FLYHOST aujourd\'hui',
            'stats.servers': 'Serveurs actifs',
            'stats.users': 'Utilisateurs',
            'stats.deploys': 'Déploiements',
            'stats.uptime': 'Uptime garanti',
            'cta.title': '🚀 Prêt à lancer votre projet ?',
            'cta.desc': "Rejoignez des centaines d'utilisateurs qui hébergent leur bot WhatsApp, Discord et bien plus encore — gratuitement.",
            'cta.start': 'Commencer gratuitement',
            'cta.plans': 'Voir les plans',
            // AUTH
            'login.title': 'Connexion',
            'login.email': 'Email',
            'login.password': 'Mot de passe',
            'login.submit': 'Se connecter',
            'login.forgot': 'Mot de passe oublié ?',
            'login.no_account': 'Pas encore de compte ?',
            'login.register_link': "S'inscrire",
            'register.title': 'Créer un compte',
            'register.username': "Nom d'utilisateur",
            'register.email': 'Email',
            'register.password': 'Mot de passe',
            'register.submit': 'Créer mon compte',
            'register.have_account': 'Déjà un compte ?',
            // DASHBOARD
            'dash.welcome': 'Bonjour',
            'dash.servers': 'Mes serveurs',
            'dash.no_servers': 'Aucun serveur actif',
            'dash.create_server': 'Créer un serveur',
            'dash.coins': 'Coins',
            'dash.plan': 'Plan actuel',
            'dash.expires': 'Expire le',
            // COMMON
            'common.loading': 'Chargement...',
            'common.error': 'Erreur',
            'common.success': 'Succès',
            'common.cancel': 'Annuler',
            'common.confirm': 'Confirmer',
            'common.save': 'Enregistrer',
            'common.delete': 'Supprimer',
            'common.edit': 'Modifier',
            'common.close': 'Fermer',
            'common.next': 'Suivant',
            'common.back': 'Retour',
            'common.free': 'Gratuit',
            'common.active': 'Actif',
            'common.inactive': 'Inactif',
            'common.status': 'Statut',
            'common.actions': 'Actions',
            'lang.switch': 'English',
        },
        en: {
            // NAV
            'nav.dashboard': 'Dashboard',
            'nav.deploy': 'Deploy',
            'nav.servers': 'My Servers',
            'nav.profile': 'My Profile',
            'nav.payment': 'Payment',
            'nav.shop': 'Shop',
            'nav.marketplace': 'Marketplace',
            'nav.forum': 'Forum',
            'nav.chat': 'Chat',
            'nav.referral': 'Referral',
            'nav.history': 'History',
            'nav.docs': 'Documentation',
            'nav.pricing': 'Pricing',
            'nav.logout': 'Logout',
            'nav.login': 'Login',
            'nav.register': 'Sign Up',
            // INDEX PAGE
            'hero.title': 'Host your servers <em>in 30 sec.</em>',
            'hero.desc': 'Create Minecraft servers, Discord bots and web apps in a few clicks. Earn coins daily to renew for free.',
            'hero.cta.register': 'Create an account',
            'hero.cta.plans': 'View plans',
            'hero.badge': '100% free · No card required',
            'hero.card.title': 'Infrastructure status',
            'hero.card.network': 'Network',
            'hero.card.uptime': 'Uptime (30 days)',
            'hero.card.latency': 'Latency',
            'hero.card.active': 'Active servers',
            'hero.card.users': 'Users',
            'hero.card.operational': 'Operational',
            'features.label': 'Why FLYHOST',
            'features.title': 'Everything you need',
            'plans.label': 'Pricing',
            'plans.title': 'Choose your plan',
            'steps.label': 'How it works',
            'steps.title': 'Live in 3 steps',
            'steps.1.title': 'Create your account',
            'steps.1.desc': 'Free signup, no credit card needed. Get 10 welcome coins instantly.',
            'steps.2.title': 'Choose a plan',
            'steps.2.desc': 'Select the RAM you need. Upload your bot or project — we handle the infrastructure.',
            'steps.3.title': 'Deploy & enjoy',
            'steps.3.desc': 'Your server is live in under 30 seconds. Interactive console, live logs, full control.',
            'stats.label': 'By the numbers',
            'stats.title': 'FLYHOST today',
            'stats.servers': 'Active servers',
            'stats.users': 'Users',
            'stats.deploys': 'Deployments',
            'stats.uptime': 'Guaranteed uptime',
            'cta.title': '🚀 Ready to launch your project?',
            'cta.desc': 'Join hundreds of users hosting their WhatsApp bot, Discord bot and more — for free.',
            'cta.start': 'Start for free',
            'cta.plans': 'View plans',
            // AUTH
            'login.title': 'Login',
            'login.email': 'Email',
            'login.password': 'Password',
            'login.submit': 'Sign in',
            'login.forgot': 'Forgot password?',
            'login.no_account': 'No account yet?',
            'login.register_link': 'Sign up',
            'register.title': 'Create an account',
            'register.username': 'Username',
            'register.email': 'Email',
            'register.password': 'Password',
            'register.submit': 'Create my account',
            'register.have_account': 'Already have an account?',
            // DASHBOARD
            'dash.welcome': 'Hello',
            'dash.servers': 'My servers',
            'dash.no_servers': 'No active server',
            'dash.create_server': 'Create a server',
            'dash.coins': 'Coins',
            'dash.plan': 'Current plan',
            'dash.expires': 'Expires on',
            // COMMON
            'common.loading': 'Loading...',
            'common.error': 'Error',
            'common.success': 'Success',
            'common.cancel': 'Cancel',
            'common.confirm': 'Confirm',
            'common.save': 'Save',
            'common.delete': 'Delete',
            'common.edit': 'Edit',
            'common.close': 'Close',
            'common.next': 'Next',
            'common.back': 'Back',
            'common.free': 'Free',
            'common.active': 'Active',
            'common.inactive': 'Inactive',
            'common.status': 'Status',
            'common.actions': 'Actions',
            'lang.switch': 'Français',
        }
    };

    let currentLang = localStorage.getItem('fh_lang') || 'fr';

    function t(key) {
        return TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS['fr']?.[key] || key;
    }

    function applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const val = t(key);
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = val;
            } else if (el.tagName === 'META') {
                el.content = val;
            } else {
                el.innerHTML = val;
            }
        });
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            el.title = t(el.getAttribute('data-i18n-title'));
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
        });
        // Update html lang attribute
        document.documentElement.lang = currentLang;
        // Update lang toggle button text
        const btn = document.getElementById('lang-toggle-btn');
        if (btn) btn.textContent = t('lang.switch');
    }

    function setLang(lang) {
        currentLang = lang;
        localStorage.setItem('fh_lang', lang);
        applyTranslations();
    }

    function toggleLang() {
        setLang(currentLang === 'fr' ? 'en' : 'fr');
    }

    // Auto-apply on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyTranslations);
    } else {
        applyTranslations();
    }

    // Expose globally
    w.FHLang = { t, setLang, toggleLang, current: () => currentLang, apply: applyTranslations };
    w.t = t;

})(window);
