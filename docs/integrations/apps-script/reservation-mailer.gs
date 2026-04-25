/**
 * Delicial Reservation Form Mailer (Google Apps Script)
 *
 * Sends admin reservation notification + guest confirmation.
 */

const RESERVATION_CONFIG = {
  appName: "Delicial",
  adminEmail: "reservations@delicial.com",
  senderName: "Delicial Reservations",
  apiKey: "REPLACE_WITH_STRONG_SHARED_SECRET",
  timezone: "Asia/Kolkata",
};

function doPost(e) {
  try {
    const payload = parsePayload_(e);
    validateApiKey_(payload.apiKey, RESERVATION_CONFIG.apiKey);

    const data = normalizeReservationPayload_(payload);
    validateReservationPayload_(data);

    sendReservationAdminEmail_(data);
    sendReservationAckEmail_(data);

    return jsonResponse_(200, {
      success: true,
      message: "Reservation emails sent",
      requestId: Utilities.getUuid(),
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return jsonResponse_(400, {
      success: false,
      error: { message: error.message || "Unknown error" },
      timestamp: new Date().toISOString(),
    });
  }
}

function normalizeReservationPayload_(payload) {
  return {
    name: cleanText_(payload.name),
    email: cleanText_(payload.email).toLowerCase(),
    phone: digitsOnly_(payload.phone, 10),
    guests: Number(payload.guests || 0),
    date: cleanText_(payload.date),
    time: cleanText_(payload.time),
    occasion: cleanText_(payload.occasion || "Casual Dining"),
    notes: cleanText_(payload.notes || ""),
    source: cleanText_(payload.source || "Reservation Page"),
    submittedAt: new Date(),
  };
}

function validateReservationPayload_(data) {
  if (!data.name) throw new Error("name is required");
  if (!isEmail_(data.email)) throw new Error("valid email is required");
  if (!/^\d{10}$/.test(data.phone)) throw new Error("phone must be 10 digits");
  if (!Number.isFinite(data.guests) || data.guests < 1 || data.guests > 30) {
    throw new Error("guests must be between 1 and 30");
  }
  if (!data.date) throw new Error("date is required");
  if (!data.time) throw new Error("time is required");
}

function sendReservationAdminEmail_(data) {
  const subject = `[${RESERVATION_CONFIG.appName}] New Reservation: ${data.name} (${data.date} ${data.time})`;
  const html = renderMailShell_(
    "New Reservation Request",
    "A customer submitted a table reservation request.",
    [
      ["Guest", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Guests", String(data.guests)],
      ["Date", data.date],
      ["Time", data.time],
      ["Occasion", data.occasion],
      ["Notes", data.notes || "-"],
      ["Source", data.source],
      ["Submitted", formatDateTime_(data.submittedAt)],
    ],
    "Please confirm availability with the guest.",
  );

  MailApp.sendEmail({
    to: RESERVATION_CONFIG.adminEmail,
    subject: subject,
    htmlBody: html,
    name: RESERVATION_CONFIG.senderName,
    replyTo: data.email,
  });
}

function sendReservationAckEmail_(data) {
  const subject = `${RESERVATION_CONFIG.appName}: Reservation request received`;
  const html = renderMailShell_(
    "Your Reservation Is In Review",
    `Hi ${escapeHtml_(data.name)}, we received your reservation request. Our team will confirm shortly.`,
    [
      ["Date", data.date],
      ["Time", data.time],
      ["Guests", String(data.guests)],
      ["Occasion", data.occasion],
      ["Reference", `RSV-${Utilities.getUuid().slice(0, 8).toUpperCase()}`],
    ],
    "Thank you for choosing Delicial.",
  );

  MailApp.sendEmail({
    to: data.email,
    subject: subject,
    htmlBody: html,
    name: RESERVATION_CONFIG.senderName,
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
    RESERVATION_CONFIG.timezone,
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
