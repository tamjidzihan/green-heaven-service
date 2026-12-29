const nodemailer = require("nodemailer");
const env = require("../config/env");
const logger = require("../utils/logger");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getTransporter() {
  if (!env.smtp.host) return null;
  return nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth:
      env.smtp.user || env.smtp.password
        ? { user: env.smtp.user, pass: env.smtp.password }
        : undefined,
  });
}

async function sendMail({ to, subject, html }) {
  const transporter = getTransporter();
  if (!transporter) {
    throw new Error("SMTP is not configured.");
  }
  return transporter.sendMail({
    from: env.mailFrom,
    to,
    subject,
    html,
  });
}

async function sendQuotationEmails(quotation) {
  const safe = {
    customerName: escapeHtml(quotation.customerName),
    companyName: escapeHtml(quotation.companyName || "Not provided"),
    email: escapeHtml(quotation.email || "Not provided"),
    phone: escapeHtml(quotation.phone || "Not provided"),
    serviceCategory: escapeHtml(quotation.serviceCategory),
    serviceLocation: escapeHtml(quotation.serviceLocation),
    subject: escapeHtml(quotation.subject),
    message: escapeHtml(quotation.message),
    referenceNumber: escapeHtml(quotation.referenceNumber),
  };

  const adminRecipient =
    env.adminNotificationEmail || (quotation.email ? undefined : undefined);

  const attempts = [];
  if (adminRecipient) {
    attempts.push(
      sendMail({
        to: adminRecipient,
        subject: `New quotation ${safe.referenceNumber} - ${safe.serviceCategory}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#123522">
            <h1 style="margin-bottom:16px">New quotation request</h1>
            <p><strong>Reference:</strong> ${safe.referenceNumber}</p>
            <p><strong>Customer:</strong> ${safe.customerName}</p>
            <p><strong>Organization:</strong> ${safe.companyName}</p>
            <p><strong>Email:</strong> ${safe.email}</p>
            <p><strong>Phone:</strong> ${safe.phone}</p>
            <p><strong>Service:</strong> ${safe.serviceCategory}</p>
            <p><strong>Location:</strong> ${safe.serviceLocation}</p>
            <p><strong>Subject:</strong> ${safe.subject}</p>
            <p><strong>Requirements:</strong><br>${safe.message.replaceAll("\n", "<br>")}</p>
            ${env.adminDashboardUrl ? `<p><a href="${escapeHtml(env.adminDashboardUrl)}">Open admin dashboard</a></p>` : ""}
          </div>
        `,
      }).catch((error) => {
        logger.error("Failed to send admin quotation notification email", {
          referenceNumber: quotation.referenceNumber,
          error,
        });
      }),
    );
  } else {
    logger.warn("ADMIN_NOTIFICATION_EMAIL is not configured", {
      referenceNumber: quotation.referenceNumber,
    });
  }

  if (quotation.email) {
    attempts.push(
      sendMail({
        to: quotation.email,
        subject: `We received your quotation request ${safe.referenceNumber}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#123522">
            <h1 style="margin-bottom:16px">Thank you, ${safe.customerName}</h1>
            <p>We received your quotation request.</p>
            <p><strong>Reference:</strong> ${safe.referenceNumber}</p>
            <p><strong>Service:</strong> ${safe.serviceCategory}</p>
            <p>Our team will review the details and contact you using the information provided.</p>
            <p style="margin-top:24px">Green Heaven Service</p>
          </div>
        `,
      }).catch((error) => {
        logger.error("Failed to send customer confirmation email", {
          referenceNumber: quotation.referenceNumber,
          recipient: quotation.email,
          error,
        });
      }),
    );
  }

  await Promise.all(attempts);
}

module.exports = { sendQuotationEmails };
