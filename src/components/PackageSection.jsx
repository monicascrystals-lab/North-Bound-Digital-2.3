import { useState } from "react";
import packages, { currencies, formatPrice, pricing } from "../data/packages.js";
import SectionHeading from "./SectionHeading.jsx";
import MagicBento from "./MagicBento.jsx";

const OFFER_END = new Date("2027-01-31T23:59:59+02:00");

const packageFormOptions = {
  Essential: "Essential website (up to 3 pages)",
  Business: "Business website (up to 6 pages)",
  Professional: "Professional website (up to 10 pages)",
};

function PackageCard({ details, currency, onChoose }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `features-${details.name.toLowerCase()}`;
  const prices = details.prices[currency.code];
  const launchOfferActive = new Date() <= OFFER_END;
  const discountedSetup = Math.round(prices.setup * 0.75);
  const setupSavings = prices.setup - discountedSetup;
  const setupPrice = formatPrice(
    launchOfferActive ? discountedSetup : prices.setup,
    currency,
  );
  const originalSetupPrice = formatPrice(prices.setup, currency);
  const savingsPrice = formatPrice(setupSavings, currency);
  const monthlyPrice = formatPrice(prices.monthly, currency);
  const savingsBadge = `Save ${savingsPrice}`;

  return (
    <article
      className={`package-card${details.badge ? " featured" : ""}`}
    >
      {details.badge && <span className="package-badge">{details.badge}</span>}
      <div className="package-card-content">
        <p className="package-name">{details.name}</p>
        <div className="package-pricing" aria-label={`${details.name} pricing`}>
          <p className="package-setup-price">
            {launchOfferActive && (
              <>
                <span className="visually-hidden">Original price: </span>
                <s className="package-original-price">{originalSetupPrice}</s>
              </>
            )}
            <span className="visually-hidden">
              {launchOfferActive ? "Discounted price: " : "Setup price: "}
            </span>
            <span className="package-fee-value">{setupPrice}</span>
            <span className="package-fee-label"> setup</span>
            {launchOfferActive && (
              <>
                <span className="package-save-badge">{savingsBadge}</span>
                <span className="package-offer-end">Offer ends 31 Jan 2027</span>
              </>
            )}
          </p>
          <p>
            <span className="package-fee-value">{monthlyPrice}</span>
            <span className="package-fee-label"> / month</span>
          </p>
        </div>
        <p className="package-description">{details.description}</p>
        <p className="package-pages">{details.pages}</p>
        <ul className="package-highlights">
          {details.highlights.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <button
          className="button button-primary package-choose"
          type="button"
          onClick={() => onChoose(
            packageFormOptions[details.name],
            details.name,
            `${setupPrice} setup | ${monthlyPrice}/month`,
            currency.code,
          )}
        >
          Choose {details.name} <span aria-hidden="true">→</span>
        </button>
        <button
          className="package-expand"
          type="button"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? "Show Less" : "View Everything Included"}
          <span className={`expand-chevron${expanded ? " turned" : ""}`} aria-hidden="true">
            ⌄
          </span>
        </button>
        <div
          className={`package-details${expanded ? " expanded" : ""}`}
          id={detailsId}
          aria-hidden={!expanded}
          inert={!expanded}
        >
          <div className="package-details-inner">
            <p className="package-includes-label">{details.includesHeading}</p>
            <ul className="check-list">
              {details.features.map((feature, index) => (
                <li key={`${details.name}-${index}`}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

function PackageSection({
  onChoosePackage,
  currencyCode,
  onCurrencyChange,
}) {
  const currency = currencies.find((item) => item.code === currencyCode) ?? currencies[0];
  const launchOfferActive = new Date() <= OFFER_END;

  return (
    <section
      className="packages-section section-pad"
      id="packages"
      aria-labelledby="packages-title"
    >
      <div className="content-width packages-content">
        <SectionHeading
          headingId="packages-title"
          title="Website Packages"
          animatedTitle
          description="Professional website packages designed for businesses at every stage. Choose the option that best fits your needs, or contact me for a custom solution."
        />
        <div className="currency-control">
          <label htmlFor="currency-select">Select your currency</label>
          <select
            id="currency-select"
            value={currencyCode}
            onChange={(event) => onCurrencyChange(event.target.value)}
          >
            {currencies.map((option) => (
              <option value={option.code} key={option.code}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        {launchOfferActive && (
          <div className="launch-offer-banner" role="status">
            25% off all setup fees until 31 January 2027
          </div>
        )}
        <MagicBento
          className="packages-bento"
          columns={3}
          rowHeight={480}
          gap={10}
          radius={10}
          theme="dark"
          glowColor="#a6bfd0"
          enableStars
          particleCount={25}
          spotlightRadius={350}
          intro={false}
          clickEffect={false}
          textAutoHide={false}
          style={{ gridAutoRows: "minmax(480px, auto)" }}
          items={packages.map((details) => ({
            id: details.name,
            content: (
              <PackageCard
                details={details}
                currency={currency}
                onChoose={onChoosePackage}
              />
            ),
          }))}
        />
        <div className="custom-quote">
          <div>
            <p className="section-kicker">Custom solution</p>
            <h3>Need something more complex?</h3>
            <p>
              Request a custom quote for advanced integrations, custom
              applications, extensive CMS functionality or services beyond the listed packages.
            </p>
          </div>
          <button
            type="button"
            className="button button-primary"
            onClick={() => onChoosePackage(
              "Custom quote / complex project",
              "Custom",
              "Custom quotation",
              currency.code,
            )}
          >
            Request a Custom Quote <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="pricing-subsections">
          <section className="management-inclusions" aria-labelledby="management-inclusions-title">
            <h3 id="management-inclusions-title">Monthly Website Management Includes</h3>
            <ul className="check-list management-checklist">
              {[
                "Hosting",
                "SSL security",
                "Website monitoring",
                "Technical maintenance",
                "Backups",
                "Content updates",
                "Menu updates",
                "Special promotions",
                "Functionality checks",
                "Technical support",
                "Domain management",
              ].map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <p className="subscription-commitment">
              All website packages include a minimum 12-month subscription commitment. This covers your website's ongoing hosting, maintenance and management. Cancellation conditions and website ownership arrangements will be clearly explained before your project begins.
            </p>
            <p className="pricing-exclusions">
              Third-party subscriptions, premium assets, booking software licences and external service fees are excluded unless explicitly included in a quotation.
            </p>
          </section>

          <section className="pricing-faq" aria-labelledby="pricing-faq-title">
            <p className="section-kicker">Before you enquire</p>
            <h3 id="pricing-faq-title">Pricing Information</h3>
            <div className="faq-grid">
              {[
                ["Prices and quotations", "All advertised prices are starting prices. USD is the default; fixed regional prices are available via the currency selector. Final quotations depend on requirements, functionality and complexity."],
                ["Payment terms", "A 50% deposit is required before development begins. The remaining 50% is payable before public launch."],
                ["Domains and hosting", "Domain registration and renewal fees are billed separately. Website hosting is provided through a monthly Website Care & Hosting retainer, with the fee confirmed in your quotation. Domain connection and SSL/HTTPS setup are included in website packages."],
                ["Client responsibilities", "Clients provide their own content, branding and images unless additional services are purchased, plus access to domains and relevant third-party services."],
                ["Revisions and support", "Each package includes its stated revision rounds. Additional revisions and out-of-scope changes are quoted separately. Included support covers defects in the original agreed scope."],
                ["Ownership and SEO", "After full payment, clients retain ownership of their website and domain, subject to third-party licences. SEO work does not guarantee rankings. Third-party platforms remain subject to their own terms and fees."],
                ["Taxes", "Advertised prices exclude applicable taxes unless stated in the final quotation or invoice under the relevant tax requirements for the client and market."],
              ].map(([title, text]) => (
                <article className="faq-item" key={title}>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

      </div>
    </section>
  );
}

export default PackageSection;
