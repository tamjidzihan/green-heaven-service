const crypto = require("crypto");

function generateQuotationReference(date = new Date()) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const random = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `GHS-${yyyy}${mm}${dd}-${random}`;
}

module.exports = generateQuotationReference;
