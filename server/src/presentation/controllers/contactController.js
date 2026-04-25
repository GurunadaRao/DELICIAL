import ContactSubmission from "../../../models/contactModel.js";
import { fail, ok } from "../../shared/utils/response.js";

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

    return ok(
      res,
      {
        _id: String(submission._id),
        createdAt: submission.createdAt,
        status: submission.status,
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
