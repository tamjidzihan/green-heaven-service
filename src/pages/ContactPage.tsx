import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PageIntro } from "../components/common/PageIntro";
import { QuotationCaptcha } from "../components/common/QuotationCaptcha";
import { ScrollReveal } from "../components/common/ScrollReveal";
import { Seo } from "../components/common/Seo";
import { company } from "../data/company";
import { services } from "../data/services";
import {
  fetchQuotationCaptcha,
  QuotationApiError,
  submitQuotation,
  type CaptchaChallenge,
  type QuotationSubmission,
} from "../services/quotationService";

const INTERACTION_COOKIE_NAME = "ghs_q_human";

function markBrowserInteractionCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${INTERACTION_COOKIE_NAME}=1; path=/; max-age=1800; SameSite=Lax`;
}

export function ContactPage() {
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<QuotationSubmission | null>(null);
  const [captcha, setCaptcha] = useState<CaptchaChallenge | null>(null);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaLoading, setCaptchaLoading] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const [cookiesEnabled] = useState(() =>
    typeof navigator !== "undefined" ? navigator.cookieEnabled !== false : true,
  );
  const contactRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const interactedRef = useRef(false);

  const loadCaptcha = useCallback(async () => {
    setCaptchaLoading(true);
    setCaptchaError("");
    setCaptchaAnswer("");
    try {
      const challenge = await fetchQuotationCaptcha();
      setCaptcha(challenge);
    } catch (error) {
      setCaptcha(null);
      setCaptchaError(
        error instanceof Error
          ? error.message
          : "Could not load the security verification code. Please try again.",
      );
    } finally {
      setCaptchaLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCaptcha();
  }, [loadCaptcha]);

  const handleUserInteraction = () => {
    if (interactedRef.current) return;
    interactedRef.current = true;
    markBrowserInteractionCookie();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const files = formData.getAll("attachments").filter((value): value is File => value instanceof File && value.size > 0);

    if (!email && !phone) {
      setFormError("Please provide either an email address or a phone number.");
      contactRef.current?.focus();
      return;
    }

    if (!captcha?.captchaToken) {
      setFormError("Please wait for the security verification code to load or refresh it.");
      return;
    }

    if (!captchaAnswer.trim()) {
      setFormError("Please enter the security verification code.");
      return;
    }

    markBrowserInteractionCookie();
    setFormError("");
    setSubmission(null);

    if (files.length > 5) {
      setFormError("You can attach up to five files.");
      return;
    }

    if (files.some((file) => file.size > 5 * 1024 * 1024)) {
      setFormError("Each attachment must be 5 MB or smaller.");
      return;
    }

    formData.set("captchaToken", captcha.captchaToken);
    formData.set("captchaAnswer", captchaAnswer.trim().toUpperCase());

    setIsSubmitting(true);
    try {
      const result = await submitQuotation(formData);
      setSubmission(result);
      formRef.current?.reset();
      void loadCaptcha();
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Your request could not be submitted. Please try again or contact us by phone.",
      );
      if (
        error instanceof QuotationApiError &&
        error.code &&
        (error.code.startsWith("CAPTCHA_") || error.code === "BOT_DETECTED")
      ) {
        void loadCaptcha();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Contact Green Heaven Service"
        description="Request a quotation from Green Heaven Service, or contact the team directly by phone or email."
      />
      <PageIntro
        description="Tell us about your requirement. Submit a quotation request or contact the team directly by phone or email."
        eyebrow="Contact"
        title="Let’s talk about what you need."
      />
      <section className="section section--bone">
        <ScrollReveal className="site-container contact-grid" stagger>
          <div className="contact-details gh-reveal-item">
            <p className="eyebrow">Green Heaven Service</p>
            <h2>Reach out directly.</h2>
            <div className="contact-detail">
              <span aria-hidden="true">
                <Phone size={18} />
              </span>
              <div>
                <h3>Phone & Hotline</h3>
                <div className="contact-phone-list">
                  {company.phoneNumbers.map((item) => (
                    <div className="contact-phone-item" key={item.label}>
                      <span className="contact-phone-tag">{item.label}</span>
                      <a className="contact-phone-number" href={`tel:${item.tel}`}>
                        {item.number}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="contact-detail">
              <span aria-hidden="true">
                <Mail size={18} />
              </span>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </div>
            <div className="contact-detail">
              <span aria-hidden="true">
                <MapPin size={18} />
              </span>
              <div>
                <h3>Head Office</h3>
                <p>{company.address}</p>
              </div>
            </div>
            <div className="contact-license-card">
              <ShieldCheck aria-hidden="true" size={18} />
              <div>
                <span>Registered Trade License</span>
                <strong>{company.tradeLicense}</strong>
              </div>
            </div>
          </div>

          <form
            aria-busy={isSubmitting}
            className="contact-form gh-reveal-item"
            onChange={() => {
              handleUserInteraction();
              if (formError) setFormError("");
            }}
            onFocus={handleUserInteraction}
            onPointerDown={handleUserInteraction}
            onSubmit={handleSubmit}
            ref={formRef}
          >
            <div className="contact-form__heading">
              <div>
                <p className="eyebrow">Enquiry</p>
                <h2>Request a quotation</h2>
              </div>
              <ArrowUpRight aria-hidden="true" size={20} />
            </div>
            <p className="contact-form__note">
              Send your requirements directly to Green Heaven Service. Provide at least one way for us to contact you.
            </p>
            <div className="form-row">
              <label htmlFor="contact-name">
                <span className="contact-form__label-text">
                  Name <span className="contact-form__required" aria-hidden="true">*</span>
                </span>
                <input
                  autoComplete="name"
                  id="contact-name"
                  name="customerName"
                  placeholder="Your full name…"
                  required
                />
              </label>
              <label htmlFor="contact-org">
                <span className="contact-form__label-text">
                  Organization <small>(optional)</small>
                </span>
                <input
                  autoComplete="organization"
                  id="contact-org"
                  name="companyName"
                  placeholder="Company or building…"
                />
              </label>
            </div>
            <div className="form-row">
              <label htmlFor="contact-email">
                <span className="contact-form__label-text">Email</span>
                <input
                  autoComplete="email"
                  aria-describedby={formError ? "contact-info-error" : undefined}
                  id="contact-email"
                  name="email"
                  placeholder="name@company.com…"
                  ref={contactRef}
                  spellCheck={false}
                  type="email"
                />
              </label>
              <label htmlFor="contact-phone">
                <span className="contact-form__label-text">Phone</span>
                <input
                  autoComplete="tel"
                  aria-describedby={formError ? "contact-info-error" : undefined}
                  id="contact-phone"
                  name="phone"
                  placeholder="+880 17XX XXXXXX…"
                  type="tel"
                />
              </label>
            </div>
            <label htmlFor="contact-service">
              <span className="contact-form__label-text">
                Service of interest{" "}
                <span className="contact-form__required" aria-hidden="true">*</span>
              </span>
              <select defaultValue="" id="contact-service" name="serviceCategory" required>
                <option value="" disabled>Select a service</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
            <label htmlFor="contact-location">
              <span className="contact-form__label-text">
                Service location{" "}
                <span className="contact-form__required" aria-hidden="true">*</span>
              </span>
              <input
                autoComplete="address-level2"
                id="contact-location"
                maxLength={255}
                name="serviceLocation"
                placeholder="City, area, or site address…"
                required
              />
            </label>
            <label htmlFor="contact-message">
              <span className="contact-form__label-text">
                Message <span className="contact-form__required" aria-hidden="true">*</span>
              </span>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell us about your site location, service needs, and preferred schedule…"
                required
                rows={4}
              />
            </label>
            <label htmlFor="contact-attachments">
              <span className="contact-form__label-text">
                Attachments <small>(optional, up to 5 files; 5 MB each)</small>
              </span>
              <input
                accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"
                id="contact-attachments"
                multiple
                name="attachments"
                type="file"
              />
            </label>
            <QuotationCaptcha
              answer={captchaAnswer}
              challenge={captcha}
              cookiesEnabled={cookiesEnabled}
              disabled={isSubmitting}
              isLoading={captchaLoading}
              loadError={captchaError}
              onAnswerChange={setCaptchaAnswer}
              onRefresh={() => {
                handleUserInteraction();
                void loadCaptcha();
              }}
            />
            {formError && (
              <p className="form-error" id="contact-info-error" role="alert">
                {formError}
              </p>
            )}
            {submission && (
              <div className="form-success" role="status">
                <strong>Quotation request received.</strong>
                <span>Your reference number is {submission.referenceNumber}. Keep it for your records.</span>
              </div>
            )}
            <button className="button button--frost" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Submitting request…" : "Submit quotation request"}{" "}
              {!isSubmitting && <ArrowUpRight aria-hidden="true" size={17} />}
            </button>
            <p className="form-required-note">
              * Required field. Provide either an email address or a phone number. Attachments are limited to five files, 5 MB each.
            </p>
          </form>
        </ScrollReveal>
      </section>
    </>
  );
}
