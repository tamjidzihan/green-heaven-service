import { PageIntro } from "../components/common/PageIntro";
import { ScrollReveal } from "../components/common/ScrollReveal";
import { Seo } from "../components/common/Seo";
import { company } from "../data/company";

export function PrivacyPolicyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy | Green Heaven Service"
        description="Privacy information about quotation requests submitted through the Green Heaven Service website."
      />
      <PageIntro
        description="How information is handled when you use this website and submit a quotation request."
        eyebrow="Website information"
        title="Privacy policy."
      />
      <section className="section section--bone">
        <ScrollReveal as="article" className="site-container legal-copy">
          <h2>Enquiries</h2>
          <p>
            When you submit the quotation form, the information you provide is sent to Green Heaven Service’s quotation system so the company can review and respond to your request. A reference number is returned after the request is stored. If you provide an email address, it may also be used to send an acknowledgement. Email notifications depend on the company’s mail configuration.
          </p>
          <h2>Information you provide</h2>
          <p>
            The form collects your name, optional organization, email address and/or phone number, requested service, service location, requirements, and any attachments you choose to include. This information is used to manage the quotation request, contact you about it, and maintain its administrative history. Do not upload sensitive personal information unrelated to your request.
          </p>
          <h2>Retention and service providers</h2>
          <p>
            Submitted requests and attachments are stored by the systems Green Heaven Service configures to operate the quotation service. The company should set appropriate retention and access controls for its database, file storage, hosting, and email providers.
          </p>
          <h2>Spam protection and cookies</h2>
          <p>
            To protect the quotation form from automated spam, the website displays a temporary verification code and sets essential verification cookies (<code>ghs_q_captcha</code>, <code>ghs_q_browser</code>, and <code>ghs_q_human</code>). These cookies are used only to confirm that submissions come from a real browser session and are not used for advertising or cross-site tracking.
          </p>
          <h2>Website hosting</h2>
          <p>
            The website does not currently describe or configure analytics or advertising services. The hosting provider may process technical request data as part of serving the site; hosting-specific practices should be confirmed with the eventual provider.
          </p>
          <h2>Questions</h2>
          <p>
            For questions about this notice or information you have shared, contact{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
        </ScrollReveal>
      </section>
    </>
  );
}
