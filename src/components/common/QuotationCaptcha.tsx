import { RefreshCw, ShieldCheck } from "lucide-react";
import type { CaptchaChallenge } from "../../services/quotationService";

type QuotationCaptchaProps = {
  challenge: CaptchaChallenge | null;
  answer: string;
  onAnswerChange: (value: string) => void;
  onRefresh: () => void;
  isLoading: boolean;
  loadError: string;
  cookiesEnabled: boolean;
  disabled?: boolean;
};

export function QuotationCaptcha({
  challenge,
  answer,
  onAnswerChange,
  onRefresh,
  isLoading,
  loadError,
  cookiesEnabled,
  disabled = false,
}: QuotationCaptchaProps) {
  return (
    <div className="captcha-field">
      <div className="captcha-field__header">
        <span className="contact-form__label-text">
          <ShieldCheck aria-hidden="true" size={15} />
          Security check{" "}
          <span className="contact-form__required" aria-hidden="true">*</span>
        </span>
      </div>

      {/* Off-screen honeypot field: real users never see or fill this; bots often do */}
      <div aria-hidden="true" className="contact-honeypot">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          autoComplete="off"
          id="contact-website"
          name="website"
          tabIndex={-1}
          type="text"
        />
      </div>

      <input
        name="captchaToken"
        readOnly
        type="hidden"
        value={challenge?.captchaToken ?? ""}
      />

      <div className="captcha-field__row">
        <div className="captcha-field__image-wrap">
          {challenge?.imageDataUrl && !loadError ? (
            <img
              alt="Security verification code"
              className="captcha-field__image"
              decoding="async"
              height={56}
              src={challenge.imageDataUrl}
              width={196}
            />
          ) : (
            <span className="captcha-field__placeholder">
              {isLoading ? "Loading code…" : "Unavailable"}
            </span>
          )}
        </div>

        <button
          aria-label="Get a new verification code"
          className="captcha-field__refresh"
          disabled={isLoading || disabled}
          onClick={onRefresh}
          title="Refresh security code"
          type="button"
        >
          <RefreshCw
            aria-hidden="true"
            className={isLoading ? "captcha-field__spinner" : undefined}
            size={17}
          />
        </button>

        <label className="captcha-field__input-label" htmlFor="contact-captcha">
          <span className="sr-only">Enter the security verification code</span>
          <input
            aria-describedby="contact-captcha-hint"
            autoCapitalize="characters"
            autoComplete="off"
            autoCorrect="off"
            className="captcha-field__input"
            disabled={disabled || !challenge}
            id="contact-captcha"
            maxLength={6}
            name="captchaAnswer"
            onChange={(event) => onAnswerChange(event.target.value.toUpperCase())}
            placeholder="Enter code…"
            required
            spellCheck={false}
            type="text"
            value={answer}
          />
        </label>
      </div>

      {!cookiesEnabled && (
        <p className="captcha-field__error" role="alert">
          Cookies appear to be disabled in your browser. Enable cookies to submit online, or contact us directly by phone or email.
        </p>
      )}

      {loadError && (
        <p className="captcha-field__error" role="alert">
          {loadError}
        </p>
      )}

      <p className="captcha-field__hint" id="contact-captcha-hint">
        Type the 5 characters shown above (not case-sensitive). Temporary browser cookies are used to verify you are human.
      </p>
    </div>
  );
}
