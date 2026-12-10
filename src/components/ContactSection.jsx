import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import MagicBento from "./MagicBento.jsx";

const contactEmail = "studio@northbounddigital.co.za";
const packageOptions = [
  "Essential website (up to 3 pages)",
  "Business website (up to 6 pages)",
  "Professional website (up to 10 pages)",
  "Website Redesign",
  "SEO & Launch Setup",
  "Website Care & Hosting",
  "Additional Services",
  "Logo & Branding",
  "Custom quote / complex project",
  "Not sure yet, help me choose",
];

function ContactSection({
  selectedPackage,
  onPackageChange,
  selectedPricing,
  currencyCode,
}) {
  const [formStatus, setFormStatus] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);

  function validateName(name) {
    const trimmedName = name.trim();
    const letterCount = (trimmedName.match(/\p{L}/gu) || []).length;
    const validCharacters = /^[\p{L}\p{M}][\p{L}\p{M}' .-]*$/u.test(trimmedName);

    if (trimmedName.length < 2 || letterCount < 2 || !validCharacters) {
      return "Invalid name";
    }

    return "";
  }

  function validateEmail(email) {
    const trimmedEmail = email.trim();
    if (trimmedEmail.length > 254) return "Invalid email address";

    const parts = trimmedEmail.split("@");
    if (parts.length !== 2) return "Invalid email address";

    const [localPart, domain] = parts;
    if (
      !localPart ||
      localPart.length > 64 ||
      localPart.startsWith(".") ||
      localPart.endsWith(".") ||
      localPart.includes("..") ||
      !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(localPart)
    ) {
      return "Invalid email address";
    }

    const domainLabels = domain.split(".");
    if (
      domainLabels.length < 2 ||
      domainLabels.some((label) =>
        !/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/.test(label),
      )
    ) {
      return "Invalid email address";
    }

    return "";
  }

  async function hasMailServer(email) {
    const domain = email.trim().split("@")[1];
    if (!domain) return false;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    try {
      const mxResponse = await fetch(
        `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`,
        { signal: controller.signal },
      );
      if (!mxResponse.ok) return null;

      const mxData = await mxResponse.json();
      if (mxData.Status === 3) return false;
      if (mxData.Answer?.length) return true;

      const addressResponse = await fetch(
        `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`,
        { signal: controller.signal },
      );
      if (!addressResponse.ok) return null;

      const addressData = await addressResponse.json();
      return addressData.Status !== 3 && Boolean(addressData.Answer?.length);
    } catch (error) {
      return null;
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const nameError = validateName(name);
    const emailFormatError = validateEmail(email);

    if (nameError || emailFormatError) {
      setFieldErrors({
        name: nameError,
        email: emailFormatError,
      });
      setFormStatus("");
      return;
    }

    setIsCheckingEmail(true);
    setFieldErrors({});
    const mailServerAvailable = await hasMailServer(email);
    setIsCheckingEmail(false);

    if (mailServerAvailable === false) {
      setFieldErrors({ email: "Email domain does not accept mail" });
      setFormStatus("");
      return;
    }

    const subject = `Website enquiry from ${formData.get("name")}`;
    const message = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `What do you need?: ${formData.get("package") || "Not selected"}`,
      ...(selectedPricing
        ? [
            `Package: ${selectedPricing.name}`,
            `Displayed price: ${selectedPricing.price}`,
            `Selected currency: ${selectedPricing.currency}`,
          ]
        : [`Selected currency: ${currencyCode}`]),
      "",
      "Project details:",
      formData.get("message"),
    ].join("\n");
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

    setFormStatus(
      "Your email app should open with your enquiry ready to send. If it doesn't, email us directly using the address below.",
    );
    window.location.href = mailto;
  }

  return (
    <section
      className="contact-section section-pad"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="content-width">
        <MagicBento
          className="contact-bento"
          columns={1}
          rowHeight={460}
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
          style={{ gridAutoRows: "minmax(460px, auto)" }}
          items={[{
            id: "contact",
            content: (
              <div className="contact-layout">
                <div className="contact-intro">
            <SectionHeading
              headingId="contact-title"
              kicker="Your next step"
              title="Let’s move your business forward."
              description="Tell me a little about your business and what you need. We can take it from there."
            />
            <div className="contact-email-block">
              <span>Email</span>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <span>Phone</span>
              <a href="tel:+27766115666">+27 76 611 5666</a>
            </div>
                </div>
                <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Your name
                <input
                  autoComplete="name"
                  name="name"
                  placeholder="Name"
                  required
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "name-error" : undefined}
                  onBlur={(event) => {
                    const error = validateName(event.currentTarget.value);
                    setFieldErrors((current) => ({ ...current, name: error }));
                  }}
                />
                {fieldErrors.name && (
                  <span className="field-error" id="name-error" role="alert">
                    {fieldErrors.name}
                  </span>
                )}
              </label>
              <label>
                Email address
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  onBlur={(event) => {
                    const error = validateEmail(event.currentTarget.value);
                    setFieldErrors((current) => ({ ...current, email: error }));
                  }}
                />
                {fieldErrors.email && (
                  <span className="field-error" id="email-error" role="alert">
                    {fieldErrors.email}
                  </span>
                )}
              </label>
            </div>
            <label>
              What do you need?
              <select
                name="package"
                value={selectedPackage}
                onChange={(event) => onPackageChange(event.target.value)}
              >
                <option value="">Select an option</option>
                {packageOptions.map((option) => (
                  <option value={option} key={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Tell me about your project
              <textarea
                name="message"
                placeholder="What are you looking to create?"
                rows="5"
                required
              />
            </label>
            <button className="button button-primary form-submit" type="submit" disabled={isCheckingEmail}>
              {isCheckingEmail ? "Checking email…" : "Move North"}
              {!isCheckingEmail && <span aria-hidden="true"> →</span>}
            </button>
            <p className="form-note">
              This opens your email app so you can review and send your enquiry.
            </p>
            {formStatus && (
              <p className="form-status" role="status">
                {formStatus}
              </p>
            )}
                </form>
              </div>
            ),
          }]}
        />
      </div>
    </section>
  );
}

export default ContactSection;
