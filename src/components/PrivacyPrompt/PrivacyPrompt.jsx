import { useEffect, useState } from 'react';
import './PrivacyPrompt.css';

const CONSENT_COOKIE = 'anontech-cookie-consent';
const ANALYTICS_ID = 'G-5RHN8FSKJZ';

const readConsent = () => {
  const consent = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(`${CONSENT_COOKIE}=`))
    ?.split('=')[1];

  return consent === 'accepted' || consent === 'rejected' ? consent : null;
};

const enableAnalytics = () => {
  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', { analytics_storage: 'denied' });
  window.gtag('consent', 'update', { analytics_storage: 'granted' });
  window.gtag('js', new Date());
  window.gtag('config', ANALYTICS_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;
  document.head.appendChild(script);
};

const disableAnalytics = () => {
  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
  }
  document.cookie.split('; ').forEach((cookie) => {
    const cookieName = cookie.split('=')[0];
    if (cookieName.startsWith('_ga')) {
      const parts = window.location.hostname.split('.');
      const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
      domains.forEach((domain) => {
        document.cookie = `${cookieName}=; max-age=0; path=/${domain}; SameSite=Lax`;
      });
    }
  });
};

const CookieConsent = () => {
  const [consent, setConsent] = useState(readConsent);
  const [isOpen, setIsOpen] = useState(!readConsent());

  useEffect(() => {
    const openSettings = () => setIsOpen(true);
    window.addEventListener('open-cookie-settings', openSettings);
    return () => window.removeEventListener('open-cookie-settings', openSettings);
  }, []);

  useEffect(() => {
    if (consent === 'accepted') enableAnalytics();
  }, [consent]);

  const chooseConsent = (choice) => {
    document.cookie = `${CONSENT_COOKIE}=${choice}; max-age=15552000; path=/; SameSite=Lax${window.location.protocol === 'https:' ? '; Secure' : ''}`;
    setConsent(choice);
    if (choice === 'rejected') disableAnalytics();
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <aside className="privacy-prompt" role="dialog" aria-labelledby="privacy-prompt-title" aria-describedby="privacy-prompt-description">
      <div className="privacy-prompt-copy">
        <h2 id="privacy-prompt-title">Cookies on this site</h2>
        <p id="privacy-prompt-description">
          We use a cookie to remember your choice. With your permission, Google Analytics
          also uses cookies to show us how the site is used.
        </p>
      </div>
      <div className="privacy-prompt-actions">
        <button type="button" className="privacy-button privacy-button-secondary" onClick={() => chooseConsent('rejected')}>
          Reject
        </button>
        <button type="button" className="privacy-button privacy-button-primary" onClick={() => chooseConsent('accepted')}>
          Accept
        </button>
      </div>
    </aside>
  );
};

export default CookieConsent;
