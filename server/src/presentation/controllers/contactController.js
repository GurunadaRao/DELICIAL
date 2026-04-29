import ContactSubmission from "../../../models/contactModel.js";
import { fail, ok } from "../../shared/utils/response.js";

const CONTACT_APPS_SCRIPT_URL = process.env.CONTACT_APPS_SCRIPT_URL || "";
const CONTACT_APPS_SCRIPT_API_KEY =
  process.env.CONTACT_APPS_SCRIPT_API_KEY || "";

const buildAppsScriptPayload = (submission) => ({
  apiKey: CONTACT_APPS_SCRIPT_API_KEY,
  name: submission.name,
  email: submission.email,
  phone: submission.phone || "",
  subject: submission.subject,
  message: submission.message,
  source: "Contact Page",
});

const sendToAppsScript = async (submission) => {
  if (!CONTACT_APPS_SCRIPT_URL) {
    throw new Error("CONTACT_APPS_SCRIPT_URL is not configured");
  }

  if (!CONTACT_APPS_SCRIPT_API_KEY) {
    throw new Error("CONTACT_APPS_SCRIPT_API_KEY is not configured");
  }

  const response = await fetch(CONTACT_APPS_SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(buildAppsScriptPayload(submission)),
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok || payload?.success === false) {
    throw new Error(
      payload?.error?.message ||
        payload?.message ||
        "Apps Script contact submission failed",
    );
  }

  return payload;
};

export const submitContact = async (req, res) => {
  const { name, email, phone, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return fail(
      res,
      "INVALID_CONTACT_PAYLOAD",
      "name, email, subject, and message are required",
      400,
    );
  }

  try {
    const submission = await ContactSubmission.create({
      name: String(name),
      email: String(email).toLowerCase(),
      phone: phone ? String(phone) : "",
      subject: String(subject),
      message: String(message),
    });

    const scriptResult = await sendToAppsScript({
      name: submission.name,
      email: submission.email,
      phone: submission.phone,
      subject: submission.subject,
      message: submission.message,
    });

    return ok(
      res,
      {
        _id: String(submission._id),
        createdAt: submission.createdAt,
        status: submission.status,
        appsScriptRequestId: scriptResult.requestId || null,
      },
      201,
    );
  } catch (error) {
    return fail(
      res,
      "CONTACT_SUBMIT_FAILED",
      error.message || "Unable to submit contact form",
      500,
    );
  }
};
