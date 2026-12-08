import { useEffect, useState } from "react";

function CookieConsent({ consent, openPreferences, onPreferencesOpened, onSave }) {
  const [isManaging, setIsManaging] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(consent?.analytics ?? false);

  useEffect(() => {
    setAnalyticsEnabled(consent?.analytics ?? false);
  }, [consent]);

  useEffect(() => {
    if (!openPreferences) return;

    setIsManaging(true);
    onPreferencesOpened();
  }, [onPreferencesOpened, openPreferences]);

  function savePreferences(analytics) {
    onSave(analytics);
    setIsManaging(false);
  }

  if (consent !== null && !isManaging) return null;

  return (
    <aside className="cookie-banner" aria-labelledby="cookie-preferences-title">
      <h2 id="cookie-preferences-title">Cookie Preferences</h2>
      {isManaging ? (
        <>
          <p>Choose whether to allow Google Analytics. Your preference is saved in your browser's local storage.</p>
          <label className="cookie-option cookie-option-toggle">
            <span>
              <strong>Analytics</strong>
              <small>Allows Google Analytics cookies to measure how visitors use the website.</small>
            </span>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(event) => setAnalyticsEnabled(event.target.checked)}
            />
          </label>
          <div className="cookie-actions">
            <button className="cookie-button cookie-button-primary" type="button" onClick={() => savePreferences(analyticsEnabled)}>
              Save preferences
            </button>
            <button className="cookie-button" type="button" onClick={() => savePreferences(false)}>
              Reject analytics
            </button>
          </div>
        </>
      ) : (
        <>
          <p>We save your theme and analytics preference in your browser's local storage. If you allow analytics, Google Analytics may use cookies to understand how visitors use the site.</p>
          <div className="cookie-actions">
            <button className="cookie-button cookie-button-primary" type="button" onClick={() => savePreferences(true)}>
              Accept analytics
            </button>
            <button className="cookie-button" type="button" onClick={() => savePreferences(false)}>
              Reject analytics
            </button>
            <button className="cookie-button cookie-button-text" type="button" onClick={() => setIsManaging(true)}>
              Manage preferences
            </button>
          </div>
        </>
      )}
      <span className="cookie-privacy-link" aria-disabled="true">
        Privacy Policy
      </span>
    </aside>
  );
}

export default CookieConsent;
