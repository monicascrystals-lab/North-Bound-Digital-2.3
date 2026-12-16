import { useId, useState } from "react";
import packages, { pricing } from "../data/packages.js";
import SectionHeading from "./SectionHeading.jsx";
import MagicBento from "./MagicBento.jsx";

const money = (value) => `R${value.toLocaleString("en-ZA")}`;
const formNames = { Essential: "Monthly website package", Business: "Monthly website package", Professional: "Monthly website package" };

function Expander({ label, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <div><button className="package-expand" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((value) => !value)}>{open ? "Show less" : label}<span className={`expand-chevron${open ? " turned" : ""}`} aria-hidden="true">⌄</span></button><div id={id} className={`package-details${open ? " expanded" : ""}`} aria-hidden={!open} inert={!open}><div className="package-details-inner">{children}</div></div></div>;
}

function PackageCard({ details, mode, onChoose }) {
  const monthly = mode === "monthly";
  const price = pricing[details.name];
  const highlights = [...details.highlights, monthly ? (details.name === "Professional" ? "Highest-priority support" : "Monthly management included") : "Hosting and care available as an option"];
  const features = [...details.features, monthly ? `Monthly management included${details.name === "Essential" ? "" : details.name === "Business" ? ", with priority support" : ", with highest-priority support"}` : "Hosting and care: optional Care Plan"];
  const cost = `${13} payments: ${money(price.start)} start fee + 12 monthly payments of ${money(price.monthly)} = ${money(price.start + price.monthly * 12)}. After 12 months the website is yours.`;
  return <article className={`package-card${details.badge ? " featured" : ""}`}>
    {details.badge && <span className="package-badge">{details.badge}</span>}
    <div className="package-card-content">
      <p className="package-name">{details.name}</p>
      <div className="package-pricing" aria-label={`${details.name} pricing`}>
        <p><span className="package-fee-value">{monthly ? `${money(price.monthly)}` : money(price.once)}</span><span className="package-fee-label">{monthly ? " /month" : " once-off"}</span></p>
        <p className="package-fee-label">{monthly ? `plus ${money(price.start)} start fee · about R${price.daily} a day` : <>You own it from launch<br />Optional care from {money(price.care)}/month</>}</p>
      </div>
      <p className="package-description">{details.description}</p>
      <ul className="package-highlights">{highlights.map((item) => <li key={item}>{item}</li>)}</ul>
      <button className="button button-primary package-choose" type="button" onClick={() => onChoose(monthly ? formNames[details.name] : "Once-off website purchase", details.name, monthly ? `${money(price.start)} start fee | ${money(price.monthly)}/month` : `${money(price.once)} once-off`, "ZAR")}>Choose {details.name} <span aria-hidden="true">→</span></button>
      <Expander label="See everything included"><ul className="check-list">{features.map((feature, index) => <li key={`${details.name}-${index}`}>{feature}</li>)}</ul></Expander>
      {monthly && <Expander label="Cost over 12 months"><p>{cost}</p></Expander>}
    </div>
  </article>;
}

const partnership = [
  ["How the 12 months work", <ol><li>Pay the start fee (it equals one month) and we begin.</li><li>We design and build your website.</li><li>When it launches, your 12 monthly payments begin. Hosting, security, backups, updates and support are included.</li><li>After the 12th payment, the website is yours.</li></ol>],
  ["After 12 months", <><p>The website is yours and you choose what next:</p><ul><li>Keep us on with the optional Care Plan: R350 a month (Essential), R500 (Business) or R750 (Professional). Cancel with 30 days' notice.</li><li>Move it elsewhere. We hand over your files, and there's no fee to leave.</li></ul></>],
  ["Cancelling early", <p>You can cancel with 20 business days' notice. An early cancellation charge applies, based on how many months you've paid. It gets smaller as the months pass. Once it's paid, the website is yours. The full details are in your agreement and in our <a href="#support-and-service-terms">Support &amp; Service Terms</a>.</p>],
];
const beforeEnquire = [
  ["Payment terms", "Monthly partnership: pay the start fee when you sign. Your 12 monthly payments begin when the website launches, by debit order, recurring card payment or EFT. Once-off: a 50% deposit before development starts and 50% before launch."],
  ["Quotations", "Package prices are fixed. Extras, add-ons and custom work are quoted, and nothing starts until you approve the quote in writing."],
  ["Taxes", "No VAT is charged."],
  ["Domains", "Domain registration and renewal fees are paid by you to your domain provider. We recommend keeping the domain in your own name with auto-renew switched on. Domain management is an optional add-on."],
  ["Your content", "You provide your own text, images and branding unless you add copywriting or logo and branding services."],
  ["Third-party costs", "Third-party subscriptions, premium plugins, booking software, email marketing platforms, paid integrations and external service charges are excluded unless your quotation says otherwise."],
  ["Ownership", <>With the monthly partnership, the website is yours after your 12th payment. With a once-off purchase, it's yours from launch. <a href="#support-and-service-terms">Read our Support &amp; Service Terms</a></>],
];

function ExpandableList({ items }) { return <div className="faq-grid">{items.map(([title, content]) => <article className="faq-item" key={title}><Expander label={title}><p>{content}</p></Expander></article>)}</div>; }

function PackageSection({ onChoosePackage }) {
  const [mode, setMode] = useState("monthly");
  return <>
    <section className="packages-section section-pad" id="packages" aria-labelledby="packages-title"><div className="content-width packages-content">
      <SectionHeading headingId="packages-title" title="Website Packages" animatedTitle description="Pay monthly and the website is yours after 12 months. Prefer to pay once-off? That's an option too." />
      <div className="currency-control" role="group" aria-label="Package payment option"><button className="button button-primary" type="button" aria-pressed={mode === "monthly"} onClick={() => setMode("monthly")}>Monthly partnership</button><button className="button button-primary" type="button" aria-pressed={mode === "once"} onClick={() => setMode("once")}>Once-off purchase</button></div>
      <MagicBento className="packages-bento" columns={3} rowHeight={480} gap={10} radius={10} theme="dark" glowColor="#a6bfd0" enableStars particleCount={25} spotlightRadius={350} intro={false} clickEffect={false} textAutoHide={false} style={{ gridAutoRows: "minmax(480px, auto)" }} items={packages.map((details) => ({ id: details.name, content: <PackageCard details={details} mode={mode} onChoose={onChoosePackage} /> }))} />
      {mode === "once" && <p className="pricing-exclusions">Pay a 50% deposit before development starts and the other 50% before launch. The once-off price covers the build. Hosting and monthly management are not included unless you add a Care Plan.</p>}
      <div className="custom-quote"><div><p className="section-kicker">Custom solution</p><h3>Need something more complex?</h3><p>Request a custom quote for advanced integrations, custom applications or services beyond the listed packages.</p></div><button type="button" className="button button-primary" onClick={() => onChoosePackage("Custom quote", "Custom", "Custom quotation", "ZAR")}>Request a Custom Quote <span aria-hidden="true">→</span></button></div>
    </div></section>
    <section className="pricing-subsections section-pad" id="partnership" aria-labelledby="partnership-title"><div className="content-width"><SectionHeading headingId="partnership-title" title="How the partnership works" /><ExpandableList items={partnership} /></div></section>
    <section className="pricing-subsections section-pad" id="monthly-management" aria-labelledby="management-title"><div className="content-width"><SectionHeading headingId="management-title" title="Monthly Website Management" description="Included with every monthly package: hosting, security, weekly backups and content updates, so you can focus on your business." />
      <div className="faq-grid"><article className="faq-item"><Expander label="What's included"><ul className="check-list">{["Managed hosting and SSL security", "Uptime monitoring", "Weekly backups", "Technical maintenance and bug fixes", "Regular checks of forms, links and key functionality", "Technical support", "Content updates (text, images, contact details, menus, promotions)"].map((item) => <li key={item}>{item}</li>)}</ul></Expander></article><article className="faq-item"><Expander label="Updates and support by package"><div className="table-responsive" style={{ overflowX: "auto" }}><table><thead><tr><th></th><th>Essential</th><th>Business</th><th>Professional</th></tr></thead><tbody><tr><th>Content updates per month</th><td>2</td><td>4</td><td>6</td></tr><tr><th>Support level</th><td>Standard</td><td>Priority</td><td>Highest priority</td></tr></tbody></table></div><p><a href="#support-and-service-terms">Read our Support &amp; Service Terms</a></p></Expander></article></div>
    </div></section>
    <section className="pricing-subsections section-pad" id="before-enquire" aria-labelledby="before-enquire-title"><div className="content-width"><SectionHeading headingId="before-enquire-title" kicker="Before you enquire" title="A few things to know" /><ExpandableList items={beforeEnquire} /></div></section>
  </>;
}
export default PackageSection;
