/**
 * Delicial Contact Form Mailer (Google Apps Script)
 *
 * Deploy as Web App (Execute as: Me, Access: Anyone with link)
 * Receives JSON body and sends:
 * 1) Admin notification email
 * 2) User acknowledgement email
 */

const CONTACT_CONFIG = {
  appName: "Delicial",
  adminEmail: "admin@delicial.com",
  senderName: "Delicial Support",
  apiKey: "REPLACE_WITH_STRONG_SHARED_SECRET",
  sheetId: "1E4dloS1gptVE5zoWz7E_-lZIptcQSy5UAbpisv9_qTY",
  sheetName: "Contact Submissions",
  timezone: "Asia/Kolkata",
};

const CONTACT_TEST_RECIPIENT = "gurunadharao571@gmail.com";

function doPost(e) {
  try {
    const payload = parsePayload_(e);
    validateApiKey_(payload.apiKey, CONTACT_CONFIG.apiKey);

    const data = normalizeContactPayload_(payload);
    validateContactPayload_(data);

    const requestId = Utilities.getUuid();
    storeContactSubmission_(data, requestId);
    sendContactAdminEmail_(data);
    sendContactAckEmail_(data);

    return jsonResponse_(200, {
      success: true,
      message: "Contact emails sent",
      requestId: requestId,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return jsonResponse_(400, {
      success: false,
      error: {
        message: error.message || "Unknown error",
      },
      timestamp: new Date().toISOString(),
    });
  }
}

function testContactMailer() {
  const sample = {
    name: "Gurunadharao",
    email: CONTACT_TEST_RECIPIENT,
    phone: "9876543210",
    subject: "Test Contact Submission",
    message: "This is a test submission for the Delicial contact mailer.",
    source: "Apps Script Test",
    submittedAt: new Date(),
  };

  const requestId = Utilities.getUuid();
  storeContactSubmission_(sample, requestId);
  sendContactAdminEmail_(sample);
  sendContactAckEmail_(sample);

  return {
    success: true,
    requestId: requestId,
    testRecipient: CONTACT_TEST_RECIPIENT,
  };
}

function normalizeContactPayload_(payload) {
  return {
    name: cleanText_(payload.name),
    email: cleanText_(payload.email).toLowerCase(),
    phone: digitsOnly_(payload.phone, 10),
    subject: cleanText_(payload.subject),
    message: cleanText_(payload.message),
    source: cleanText_(payload.source || "Contact Page"),
    submittedAt: new Date(),
  };
}

function storeContactSubmission_(data, requestId) {
  if (
    !CONTACT_CONFIG.sheetId ||
    CONTACT_CONFIG.sheetId.indexOf("REPLACE_WITH") === 0
  ) {
    throw new Error("sheetId is not configured in script");
  }

  const spreadsheet = SpreadsheetApp.openById(CONTACT_CONFIG.sheetId);
  const sheet = getOrCreateSheet_(spreadsheet, CONTACT_CONFIG.sheetName);
  ensureContactSheetHeader_(sheet);

  sheet.appendRow([
    formatDateTime_(data.submittedAt),
    requestId,
    data.name,
    data.email,
    data.phone || "",
    data.subject,
    data.message,
    data.source,
  ]);
}

function validateContactPayload_(data) {
  if (!data.name) throw new Error("name is required");
  if (!isEmail_(data.email)) throw new Error("valid email is required");
  if (!data.subject) throw new Error("subject is required");
  if (!data.message) throw new Error("message is required");
  if (data.phone && !/^\d{10}$/.test(data.phone)) {
    throw new Error("phone must be exactly 10 digits when provided");
  }
}

function ensureContactSheetHeader_(sheet) {
  if (sheet.getLastRow() > 0) return;

  sheet.appendRow([
    "Submitted At",
    "Request ID",
    "Name",
    "Email",
    "Phone",
    "Subject",
    "Message",
    "Source",
  ]);
}

function sendContactAdminEmail_(data) {
  const subject = `[${CONTACT_CONFIG.appName}] New Contact: ${data.subject}`;
  const html = renderMailShell_(
    "New Contact Request",
    "A user submitted a new support/contact request.",
    [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone || "-"],
      ["Subject", data.subject],
      ["Message", data.message],
      ["Source", data.source],
      ["Submitted", formatDateTime_(data.submittedAt)],
    ],
    "Please respond to the user as per SLA.",
  );

  MailApp.sendEmail({
    to: CONTACT_CONFIG.adminEmail,
    subject: subject,
    htmlBody: html,
    name: CONTACT_CONFIG.senderName,
    replyTo: data.email,
  });
}

function sendContactAckEmail_(data) {
  const subject = `${CONTACT_CONFIG.appName}: We received your message`;
  const html = renderMailShell_(
    "We Got Your Message",
    `Hi ${escapeHtml_(data.name)}, our support team received your request and will respond shortly.`,
    [
      ["Subject", data.subject],
      ["Submitted", formatDateTime_(data.submittedAt)],
      ["Reference", `CNT-${Utilities.getUuid().slice(0, 8).toUpperCase()}`],
    ],
    "Thank you for reaching out to Delicial.",
  );

  MailApp.sendEmail({
    to: data.email,
    subject: subject,
    htmlBody: html,
    name: CONTACT_CONFIG.senderName,
  });
}

/* ---------- Shared helpers ---------- */

function parsePayload_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error("missing request body");
  }
  const parsed = JSON.parse(e.postData.contents);
  if (!parsed || typeof parsed !== "object") {
    throw new Error("invalid JSON payload");
  }
  return parsed;
}

function validateApiKey_(received, expected) {
  if (!expected || expected.indexOf("REPLACE_WITH") === 0) {
    throw new Error("apiKey is not configured in script");
  }
  if (!received || received !== expected) {
    throw new Error("invalid apiKey");
  }
}

function jsonResponse_(statusCode, obj) {
  return ContentService.createTextOutput(
    JSON.stringify({ statusCode: statusCode, ...obj }),
  ).setMimeType(ContentService.MimeType.JSON);
}

function cleanText_(value) {
  return String(value || "")
    .trim()
    .slice(0, 5000);
}

function digitsOnly_(value, maxLen) {
  return String(value || "")
    .replace(/\D/g, "")
    .slice(0, maxLen || 50);
}

function isEmail_(value) {
  return /^\S+@\S+\.\S+$/.test(String(value || ""));
}

function formatDateTime_(dateValue) {
  return Utilities.formatDate(
    new Date(dateValue),
    CONTACT_CONFIG.timezone,
    "dd MMM yyyy, hh:mm a",
  );
}

function escapeHtml_(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderMailShell_(title, intro, rows, footerText) {
  const rowHtml = rows
    .map(function (row) {
      return `
        <tr>
          <td style="padding:8px 0;color:#6b7280;font-size:13px;vertical-align:top;width:140px;">${escapeHtml_(row[0])}</td>
          <td style="padding:8px 0;color:#111827;font-size:14px;font-weight:600;">${escapeHtml_(row[1])}</td>
        </tr>`;
    })
    .join("");

  return `
  <div style="background:#f5f5f4;padding:24px;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e7e5e4;border-radius:16px;overflow:hidden;">
      <div style="background:#991b1b;color:#ffffff;padding:18px 22px;">
        <h1 style="margin:0;font-size:20px;letter-spacing:0.2px;">Delicial</h1>
      </div>
      <div style="padding:22px;">
        <h2 style="margin:0 0 8px;font-size:20px;color:#111827;">${escapeHtml_(title)}</h2>
        <p style="margin:0 0 14px;color:#374151;font-size:14px;line-height:1.55;">${escapeHtml_(intro)}</p>
        <table style="width:100%;border-collapse:collapse;border-top:1px solid #e5e7eb;padding-top:8px;">${rowHtml}
        </table>
        <p style="margin:16px 0 0;color:#4b5563;font-size:13px;">${escapeHtml_(footerText)}</p>
      </div>
    </div>
  </div>`;
}

function getOrCreateSheet_(spreadsheet, sheetName) {
  let sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }
  return sheet;
}
