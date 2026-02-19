// ====================================== JavaScript para Banner de Cookies ======================================
document.addEventListener('DOMContentLoaded', function() {
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('acceptCookies');
    const rejectBtn = document.getElementById('rejectCookies');
    const settingsBtn = document.getElementById('cookieSettings');
    const settingsPanel = document.getElementById('cookieSettingsPanel');
    const closeSettingsBtn = document.getElementById('closeSettings');
    const saveSettingsBtn = document.getElementById('saveCookieSettings');
    
    // Verificar si ya se aceptaron las cookies
    if (!localStorage.getItem('cookieConsent')) {
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 1000);
    }
    
    // Función para establecer cookies
    function setCookie(name, value, days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        const expires = "expires=" + date.toUTCString();
        document.cookie = name + "=" + value + ";" + expires + ";path=/";
    }
    
    // Función para obtener cookies
    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }
    
    // Aceptar todas las cookies
    acceptBtn.addEventListener('click', function() {
        localStorage.setItem('cookieConsent', 'accepted');
        localStorage.setItem('cookieSettings', JSON.stringify({
            essential: true,
            analytics: true,
            marketing: true
        }));
        
        // Establecer cookies
        setCookie('cookieConsent', 'accepted', 365);
        setCookie('analyticsCookies', 'true', 365);
        setCookie('marketingCookies', 'true', 365);
        
        cookieBanner.classList.remove('show');
        
        // Aquí puedes activar Google Analytics, Facebook Pixel, etc.
        console.log('Cookies aceptadas - Activando servicios de terceros');
        
        // Activar Google Analytics si está disponible
        if (typeof gtag !== 'undefined') {
            gtag('consent', 'default', {
                'analytics_storage': 'granted',
                'ad_storage': 'granted'
            });
        }
        
        // Activar Facebook Pixel si está disponible
        if (typeof fbq !== 'undefined') {
            fbq('consent', 'grant');
        }
    });
    
    // Rechazar cookies no esenciales
    rejectBtn.addEventListener('click', function() {
        localStorage.setItem('cookieConsent', 'rejected');
        localStorage.setItem('cookieSettings', JSON.stringify({
            essential: true,
            analytics: false,
            marketing: false
        }));
        
        setCookie('cookieConsent', 'rejected', 365);
        setCookie('analyticsCookies', 'false', 365);
        setCookie('marketingCookies', 'false', 365);
        
        cookieBanner.classList.remove('show');
        
        console.log('Cookies no esenciales rechazadas');
        
        // Desactivar tracking si está disponible
        if (typeof gtag !== 'undefined') {
            gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied'
            });
        }
        
        if (typeof fbq !== 'undefined') {
            fbq('consent', 'revoke');
        }
    });
    
    // Abrir panel de configuración
    settingsBtn.addEventListener('click', function() {
        settingsPanel.classList.add('show');
        
        // Cargar configuración guardada
        const savedSettings = localStorage.getItem('cookieSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            document.getElementById('analyticsCookies').checked = settings.analytics;
            document.getElementById('marketingCookies').checked = settings.marketing;
        }
    });
    
    // Cerrar panel de configuración
    closeSettingsBtn.addEventListener('click', function() {
        settingsPanel.classList.remove('show');
    });
    
    // Cerrar panel al hacer clic fuera
    settingsPanel.addEventListener('click', function(e) {
        if (e.target === settingsPanel) {
            settingsPanel.classList.remove('show');
        }
    });
    
    // Guardar configuración personalizada
    saveSettingsBtn.addEventListener('click', function() {
        const settings = {
            essential: true,
            analytics: document.getElementById('analyticsCookies').checked,
            marketing: document.getElementById('marketingCookies').checked
        };
        
        localStorage.setItem('cookieConsent', 'custom');
        localStorage.setItem('cookieSettings', JSON.stringify(settings));
        
        // Establecer cookies según la configuración
        setCookie('cookieConsent', 'custom', 365);
        setCookie('analyticsCookies', settings.analytics ? 'true' : 'false', 365);
        setCookie('marketingCookies', settings.marketing ? 'true' : 'false', 365);
        
        settingsPanel.classList.remove('show');
        cookieBanner.classList.remove('show');
        
        console.log('Configuración de cookies guardada:', settings);
        
        // Configurar consentimiento para Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('consent', 'default', {
                'analytics_storage': settings.analytics ? 'granted' : 'denied',
                'ad_storage': settings.marketing ? 'granted' : 'denied'
            });
        }
        
        // Configurar consentimiento para Facebook Pixel
        if (typeof fbq !== 'undefined') {
            if (settings.marketing) {
                fbq('consent', 'grant');
            } else {
                fbq('consent', 'revoke');
            }
        }
        
        // Activar servicios según la configuración
        if (settings.analytics) {
            console.log('Activando Google Analytics');
        }
        if (settings.marketing) {
            console.log('Activando Facebook Pixel y otros servicios de marketing');
        }
    });
    
    // Función para verificar el estado de las cookies
    function checkCookieStatus() {
        const consent = localStorage.getItem('cookieConsent');
        if (consent) {
            console.log('Estado de cookies:', consent);
            return consent;
        }
        return null;
    }
    
    // Inicializar el estado de las cookies
    checkCookieStatus();
    
    // Función para resetear cookies (para testing)
    window.resetCookies = function() {
        localStorage.removeItem('cookieConsent');
        localStorage.removeItem('cookieSettings');
        document.cookie = 'cookieConsent=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'analyticsCookies=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'marketingCookies=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        console.log('Cookies reseteadas - Recarga la página para ver el banner nuevamente');
    };
    
    // Función para mostrar estado actual de cookies
    window.showCookieStatus = function() {
        const consent = localStorage.getItem('cookieConsent');
        const settings = localStorage.getItem('cookieSettings');
        console.log('Consentimiento:', consent);
        console.log('Configuración:', settings ? JSON.parse(settings) : 'No guardada');
        console.log('Cookies del navegador:', document.cookie);
    };
});
