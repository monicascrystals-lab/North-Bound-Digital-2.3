import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection.jsx";
import BackToTopButton from "./components/BackToTopButton.jsx";
import ContactSection from "./components/ContactSection.jsx";
import CookieConsent from "./components/CookieConsent.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Hero from "./components/Hero.jsx";
import PackageSection from "./components/PackageSection.jsx";
import PortfolioSection from "./components/PortfolioSection.jsx";
import PrivacyPolicy from "./components/PrivacyPolicy.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import SupportServiceTerms from "./components/SupportServiceTerms.jsx";
import TermsAndConditions from "./components/TermsAndConditions.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { getCookieConsent, saveCookieConsent } from "./lib/cookieConsent.js";
import { loadGoogleAnalytics, updateAnalyticsConsent } from "./lib/googleAnalytics.js";

const legalPages = {
  "#terms-and-conditions": {
    title: "Terms and Conditions",
    content: null,
  },
  "#privacy-policy": {
    title: "Privacy Policy",
    component: PrivacyPolicy,
  },
  "#support-and-service-terms": {
    title: "Support & Service Terms",
    component: SupportServiceTerms,
  },
};

function getLegalPage() {
  return legalPages[window.location.hash] ?? null;
}

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("nbd-theme");
    if (savedTheme === "dark" || savedTheme === "light") return savedTheme;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [selectedPackage, setSelectedPackage] = useState("");
  const [selectedPricing, setSelectedPricing] = useState(null);
  const [legalPage, setLegalPage] = useState(getLegalPage);
  const [cookieConsent, setCookieConsent] = useState(getCookieConsent);
  const [cookiePreferencesOpen, setCookiePreferencesOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("nbd-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      "#000E23",
    );
  }, [theme]);

  useEffect(() => {
    let wasLegalPage = Boolean(getLegalPage());

    function syncPageWithHash() {
      const page = getLegalPage();
      setLegalPage(page);

      if (page) {
        requestAnimationFrame(() => window.scrollTo(0, 0));
      } else if (wasLegalPage && window.location.hash) {
        const sectionId = window.location.hash.slice(1);
        requestAnimationFrame(() =>
          document.getElementById(sectionId)?.scrollIntoView(),
        );
      }

      wasLegalPage = Boolean(page);
    }

    window.addEventListener("hashchange", syncPageWithHash);
    return () => window.removeEventListener("hashchange", syncPageWithHash);
  }, []);

  useEffect(() => {
    const analyticsGranted = cookieConsent?.analytics === true;
    updateAnalyticsConsent(analyticsGranted);
    if (analyticsGranted) loadGoogleAnalytics();
  }, [cookieConsent]);

  function choosePackage(packageName, packageDisplayName, packagePrice, packageCurrency) {
    setSelectedPackage(packageName);
    setSelectedPricing({
      name: packageDisplayName,
      price: packagePrice,
      currency: packageCurrency,
    });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  function updateCookieConsent(analytics) {
    setCookieConsent(saveCookieConsent(analytics));
  }

  if (legalPage) {
    const LegalPageContent = legalPage.component;

    return (
      <>
        <CustomCursor />
        <SiteHeader />
        <main className="legal-page section-pad" id="main-content" tabIndex="-1">
          <div className="content-width">
            {LegalPageContent ? (
              <LegalPageContent />
            ) : legalPage.content ? (
              <>
                <h1>{legalPage.title}</h1>
                <p>{legalPage.content}</p>
              </>
            ) : (
              <TermsAndConditions />
            )}
            <a href="#home">{legalPage.title === "Support & Service Terms" ? "Back to home" : "Return to Northbound Digital"}</a>
          </div>
        </main>
        <SiteFooter onOpenCookieSettings={() => setCookiePreferencesOpen(true)} />
        <CookieConsent
          consent={cookieConsent}
          openPreferences={cookiePreferencesOpen}
          onPreferencesOpened={() => setCookiePreferencesOpen(false)}
          onSave={updateCookieConsent}
        />
        <BackToTopButton />
        <WhatsAppButton />
        <ThemeToggle theme={theme} onToggle={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
      </>
    );
  }

  return (
    <>
      <CustomCursor />
      <SiteHeader />
      <main id="main-content" tabIndex="-1">
        <Hero />
        <AboutSection />
        <ServicesSection />
        <PackageSection
          onChoosePackage={choosePackage}
        />
        <PortfolioSection />
        <ContactSection
          selectedPackage={selectedPackage}
          onPackageChange={(value) => {
            setSelectedPackage(value);
            setSelectedPricing(null);
          }}
          selectedPricing={selectedPricing}
          currencyCode="ZAR"
        />
      </main>
      <SiteFooter onOpenCookieSettings={() => setCookiePreferencesOpen(true)} />
      <CookieConsent
        consent={cookieConsent}
        openPreferences={cookiePreferencesOpen}
        onPreferencesOpened={() => setCookiePreferencesOpen(false)}
        onSave={updateCookieConsent}
      />
      <BackToTopButton />
      <WhatsAppButton />
      <ThemeToggle theme={theme} onToggle={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
    </>
  );
}

export default App;
