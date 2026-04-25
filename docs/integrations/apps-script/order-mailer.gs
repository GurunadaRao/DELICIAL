/**
 * Delicial Checkout/Order Mailer (Google Apps Script)
 *
 * Sends admin order alert + customer order confirmation email.
 */

const ORDER_CONFIG = {
  appName: "Delicial",
  adminEmail: "orders@delicial.com",
  senderName: "Delicial Orders",
  apiKey: "REPLACE_WITH_STRONG_SHARED_SECRET",
  timezone: "Asia/Kolkata",
  currency: "INR",
};

function doPost(e) {
  try {
    const payload = parsePayload_(e);
    validateApiKey_(payload.apiKey, ORDER_CONFIG.apiKey);

    const data = normalizeOrderPayload_(payload);
    validateOrderPayload_(data);

    sendOrderAdminEmail_(data);
    sendOrderAckEmail_(data);

    return jsonResponse_(200, {
      success: true,
      message: "Order emails sent",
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

function normalizeOrderPayload_(payload) {
  const orderItems = Array.isArray(payload.orderItems)
    ? payload.orderItems.map(function (item) {
        return {
          name: cleanText_(item.name),
          qty: Number(item.qty || 0),
          price: Number(item.price || 0),
        };
      })
    : [];

  return {
    orderId: cleanText_(
      payload.orderId || `ORD-${Utilities.getUuid().slice(0, 8).toUpperCase()}`,
    ),
    customerName: cleanText_(payload.customerName),
    customerEmail: cleanText_(payload.customerEmail).toLowerCase(),
    customerPhone: digitsOnly_(payload.customerPhone, 10),
    paymentMethod: cleanText_(payload.paymentMethod || "cod"),
    paymentStatus: cleanText_(payload.paymentStatus || "Pending"),
    totalAmount: Number(payload.totalAmount || 0),
    orderItems: orderItems,
    deliveryAddress: {
      street: cleanText_(
        payload.deliveryAddress && payload.deliveryAddress.street,
      ),
      city: cleanText_(payload.deliveryAddress && payload.deliveryAddress.city),
      pincode: digitsOnly_(
        payload.deliveryAddress && payload.deliveryAddress.pincode,
        6,
      ),
    },
    source: cleanText_(payload.source || "Checkout"),
    submittedAt: new Date(),
  };
}

function validateOrderPayload_(data) {
  if (!data.customerName) throw new Error("customerName is required");
  if (!isEmail_(data.customerEmail))
    throw new Error("valid customerEmail is required");
  if (!/^\d{10}$/.test(data.customerPhone))
    throw new Error("customerPhone must be 10 digits");
  if (!Number.isFinite(data.totalAmount) || data.totalAmount < 0) {
    throw new Error("totalAmount must be a valid number");
  }
  if (!Array.isArray(data.orderItems) || data.orderItems.length === 0) {
    throw new Error("orderItems are required");
  }
}

function sendOrderAdminEmail_(data) {
  const subject = `[${ORDER_CONFIG.appName}] New Order ${data.orderId}`;
  const html = renderMailShell_(
    "New Order Received",
    "A new order was placed from checkout.",
    [
      ["Order ID", data.orderId],
      ["Customer", data.customerName],
      ["Email", data.customerEmail],
      ["Phone", data.customerPhone],
      ["Payment", `${data.paymentMethod} (${data.paymentStatus})`],
      ["Total", formatCurrency_(data.totalAmount)],
      [
        "Address",
        `${data.deliveryAddress.street}, ${data.deliveryAddress.city} - ${data.deliveryAddress.pincode}`,
      ],
      ["Items", renderItemsInline_(data.orderItems)],
      ["Source", data.source],
      ["Submitted", formatDateTime_(data.submittedAt)],
    ],
    "Prepare and process this order as per operations flow.",
  );

  MailApp.sendEmail({
    to: ORDER_CONFIG.adminEmail,
    subject: subject,
    htmlBody: html,
    name: ORDER_CONFIG.senderName,
    replyTo: data.customerEmail,
  });
}

function sendOrderAckEmail_(data) {
  const subject = `${ORDER_CONFIG.appName}: Order ${data.orderId} confirmed`;
  const html = renderMailShell_(
    "Your Order Is Confirmed",
    `Hi ${escapeHtml_(data.customerName)}, thanks for ordering with Delicial.`,
    [
      ["Order ID", data.orderId],
      ["Total", formatCurrency_(data.totalAmount)],
      ["Payment", `${data.paymentMethod} (${data.paymentStatus})`],
      [
        "Delivery",
        `${data.deliveryAddress.street}, ${data.deliveryAddress.city} - ${data.deliveryAddress.pincode}`,
      ],
      ["Items", renderItemsInline_(data.orderItems)],
    ],
    "We will notify you as your order progresses.",
  );

  MailApp.sendEmail({
    to: data.customerEmail,
    subject: subject,
    htmlBody: html,
    name: ORDER_CONFIG.senderName,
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
    ORDER_CONFIG.timezone,
    "dd MMM yyyy, hh:mm a",
  );
}

function formatCurrency_(amount) {
  return `${ORDER_CONFIG.currency} ${Number(amount || 0).toFixed(2)}`;
}

function renderItemsInline_(items) {
  return items
    .map(function (item) {
      return `${item.name} x${item.qty} (${formatCurrency_(item.price)})`;
    })
    .join(" | ");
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
