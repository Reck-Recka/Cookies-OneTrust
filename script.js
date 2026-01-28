// ==================== FUNCIONES HELPER PARA COOKIES ====================

function setCookie(name, value, days, path = '/') {
    let expires = '';
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = '; expires=' + date.toUTCString();
    }
    document.cookie = name + '=' + (value || '') + expires + '; path=' + path + '; SameSite=Lax';
}

function getCookie(name) {
    const nameEQ = name + '=';
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

function generateUniqueId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function generateCSRFToken() {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

// ==================== COOKIES ESTRICTAMENTE NECESARIAS (siempre) ====================

function createNecessaryCookies() {
    setCookie('PHPSESSID', generateUniqueId(), null); // Sesión
    setCookie('sessionID', 'session_' + generateUniqueId(), null); // Sesión
    setCookie('CSRF-TOKEN', generateCSRFToken(), 1); // 1 día
    console.log('✅ Cookies NECESARIAS creadas');
}

// ==================== COOKIES FUNCIONALES ====================

function createFunctionalCookies() {
    setCookie('lang', 'es', 365);
    setCookie('language', 'es-ES', 365);
    setCookie('currency', 'EUR', 365);
    setCookie('theme', 'dark', 365);
    setCookie('region', 'ES', 365);
    console.log('✅ Cookies FUNCIONALES creadas');
}

// ==================== COOKIES ANALÍTICAS ====================

function createAnalyticsCookies() {
    // Cookies propias
    setCookie('user_visits', '1', 30);
    if (!getCookie('first_visit')) {
        setCookie('first_visit', new Date().toISOString(), 365);
    }
    setCookie('last_visit', new Date().toISOString(), 365);
    
    // Google Analytics (simuladas - sin cargar script)
    setCookie('_ga', 'GA1.2.' + generateUniqueId().substring(0, 18).replace(/-/g, ''), 730); // 2 años
    setCookie('_gid', 'GA1.2.' + generateUniqueId().substring(0, 18).replace(/-/g, ''), 1); // 1 día
    setCookie('_gat', '1', 0); // Sesión
    
    // Hotjar (simuladas - sin cargar script)
    const hjId = Math.floor(Math.random() * 1000000);
    setCookie('_hjSessionUser_' + hjId, generateUniqueId(), 365);
    setCookie('_hjSession_' + hjId, generateUniqueId(), 0); // Sesión
    
    // Facebook Pixel (simulada - sin cargar script)
    setCookie('_fbp', 'fb.1.' + Date.now() + '.' + Math.floor(Math.random() * 1000000000), 90);
    
    console.log('✅ Cookies ANALÍTICAS creadas (simuladas)');
}

// ==================== COOKIES DE MARKETING ====================

function createMarketingCookies() {
    setCookie('marketing_user_id', 'mkt_' + generateUniqueId(), 90);
    
    const urlParams = new URLSearchParams(window.location.search);
    const source = urlParams.get('utm_source') || 'direct';
    setCookie('traffic_source', source, 30);
    
    // Google AdSense (simulada - sin cargar script)
    setCookie('_gcl_au', '1.1.' + Date.now() + '.' + Math.floor(Math.random() * 1000000000), 90);
    
    // Facebook Ads (simulada - sin cargar script)
    setCookie('fr', 'fb_fr_' + generateUniqueId().substring(0, 20).replace(/-/g, ''), 90);
    
    // Google DoubleClick (simuladas - sin cargar script)
    setCookie('IDE', 'AHWqTU' + generateUniqueId().substring(0, 20).replace(/-/g, ''), 390);
    setCookie('test_cookie', '1', 0); // Sesión
    
    // YouTube (simuladas - sin cargar script)
    setCookie('YSC', 'yt_' + generateUniqueId().substring(0, 11).replace(/-/g, ''), 0); // Sesión
    setCookie('VISITOR_INFO1_LIVE', 'vi_' + generateUniqueId().substring(0, 18).replace(/-/g, ''), 180);
    
    // Vimeo (simulada - sin cargar script)
    setCookie('vuid', 'vimeo_' + generateUniqueId().substring(0, 20).replace(/-/g, ''), 730);
    
    console.log('✅ Cookies de MARKETING creadas (simuladas)');
}

// ==================== COOKIES DE REDES SOCIALES ====================

function createSocialCookies() {
    setCookie('social_interaction', 'active', 30);
    
    // LinkedIn (simulada - sin cargar script)
    setCookie('li_sugr', 'li_' + generateUniqueId().substring(0, 30).replace(/-/g, ''), 90);
    
    // Twitter/X (simulada - sin cargar script)
    setCookie('personalization_id', '"v1_' + generateUniqueId().substring(0, 30).replace(/-/g, '') + '"', 730);
    
    console.log('✅ Cookies de REDES SOCIALES creadas (simuladas)');
}

// ==================== GESTIÓN DEL BANNER DE COOKIES ====================

const cookieBanner = document.getElementById('cookieBanner');
const cookieModal = document.getElementById('cookieModal');

// Mostrar banner si no hay consentimiento previo
window.addEventListener('load', () => {
    const consent = getCookie('cookieConsent');
    if (!consent) {
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 1000);
    } else {
        // Si ya hay consentimiento, cargar según preferencias guardadas
        loadSavedPreferences();
    }
    
    // Crear siempre las cookies necesarias
    createNecessaryCookies();
});

// Aceptar todas las cookies
document.getElementById('acceptAll').addEventListener('click', () => {
    setCookie('cookieConsent', 'all', 365);
    setCookie('cookiePreferences', JSON.stringify({
        functional: true,
        analytics: true,
        marketing: true,
        social: true
    }), 365);
    
    createFunctionalCookies();
    createAnalyticsCookies();
    createMarketingCookies();
    createSocialCookies();
    
    cookieBanner.classList.remove('show');
    
    console.log('%c✅ TODAS LAS COOKIES ACEPTADAS', 'color: #00ff88; font-size: 16px; font-weight: bold;');
    showCookieSummary();
});

// Rechazar todas las cookies opcionales
document.getElementById('rejectAll').addEventListener('click', () => {
    setCookie('cookieConsent', 'necessary', 365);
    setCookie('cookiePreferences', JSON.stringify({
        functional: false,
        analytics: false,
        marketing: false,
        social: false
    }), 365);
    
    cookieBanner.classList.remove('show');
    
    console.log('%c⚠️ SOLO COOKIES NECESARIAS', 'color: #ff0080; font-size: 16px; font-weight: bold;');
});

// Abrir modal de personalización
document.getElementById('customize').addEventListener('click', () => {
    cookieModal.classList.add('show');
});

// Cerrar modal
document.getElementById('closeModal').addEventListener('click', () => {
    cookieModal.classList.remove('show');
});

// Guardar preferencias personalizadas
document.getElementById('savePreferences').addEventListener('click', () => {
    const functional = document.getElementById('functionalCookies').checked;
    const analytics = document.getElementById('analyticsCookies').checked;
    const marketing = document.getElementById('marketingCookies').checked;
    const social = document.getElementById('socialCookies').checked;
    
    setCookie('cookieConsent', 'custom', 365);
    setCookie('cookiePreferences', JSON.stringify({
        functional: functional,
        analytics: analytics,
        marketing: marketing,
        social: social
    }), 365);
    
    // Crear cookies según preferencias
    if (functional) createFunctionalCookies();
    if (analytics) createAnalyticsCookies();
    if (marketing) createMarketingCookies();
    if (social) createSocialCookies();
    
    cookieModal.classList.remove('show');
    cookieBanner.classList.remove('show');
    
    console.log('%c⚙️ PREFERENCIAS PERSONALIZADAS GUARDADAS', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
    showCookieSummary();
});

// Cargar preferencias guardadas
function loadSavedPreferences() {
    const preferencesStr = getCookie('cookiePreferences');
    if (preferencesStr) {
        try {
            const preferences = JSON.parse(preferencesStr);
            if (preferences.functional) createFunctionalCookies();
            if (preferences.analytics) createAnalyticsCookies();
            if (preferences.marketing) createMarketingCookies();
            if (preferences.social) createSocialCookies();
        } catch (e) {
            console.error('Error al cargar preferencias:', e);
        }
    }
}

// Mostrar resumen de cookies
function showCookieSummary() {
    setTimeout(() => {
        console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #00ff88; font-weight: bold;');
        console.log('%c🍪 COOKIES ACTIVAS EN ESTE SITIO', 'color: #00ff88; font-size: 16px; font-weight: bold;');
        console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #00ff88; font-weight: bold;');
        console.log('%c\n📋 Cookies actuales:', 'color: #00d4ff; font-weight: bold;');
        console.log(document.cookie || 'No hay cookies');
        console.log('%c\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n', 'color: #00ff88; font-weight: bold;');
    }, 500);
}

// ==================== CURSOR PERSONALIZADO ====================

const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 100);
    });

    // Agrandar cursor en hover de elementos interactivos
    const interactiveElements = document.querySelectorAll('a, button, input');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursorFollower.style.transform = 'scale(1.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
        });
    });
}

// ==================== HEADER SCROLL ====================

const header = document.getElementById('header');

if (header) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ==================== SMOOTH SCROLL ====================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== INICIALIZACIÓN ====================

console.log('%c🚀 Sitio de prueba de cookies cargado - ULTRA OPTIMIZADO', 'color: #00ff88; font-size: 16px; font-weight: bold;');
console.log('%c✨ Desarrollado por David Pérez para OneTrust', 'color: #00d4ff; font-size: 12px;');
console.log('%c⚡ Cookies simuladas - Sin scripts pesados - Carga instantánea', 'color: #39ff14; font-size: 12px;');
