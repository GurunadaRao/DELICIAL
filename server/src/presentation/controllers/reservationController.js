import Reservation from "../../../models/reservationModel.js";
import { fail, ok } from "../../shared/utils/response.js";

const normalizeTime = (time = "") => String(time).trim();

export const createReservation = async (req, res) => {
  const { name, phone, email, guests, date, time, occasion, notes } =
    req.body || {};

  if (!name || !phone || !email || !date || !time) {
    return fail(
      res,
      "INVALID_RESERVATION_PAYLOAD",
      "name, phone, email, date, and time are required",
      400,
    );
  }

  const guestsCount = Number(guests);
  if (!Number.isFinite(guestsCount) || guestsCount < 1) {
    return fail(res, "INVALID_GUEST_COUNT", "guests must be at least 1", 400);
  }

  try {
    const normalizedTime = normalizeTime(time);
    const existing = await Reservation.countDocuments({
      date: String(date),
      time: normalizedTime,
      status: "Confirmed",
    });

    if (existing >= 20) {
      return fail(
        res,
        "SLOT_UNAVAILABLE",
        "Selected slot is unavailable. Please choose another time.",
        409,
      );
    }

    const reservation = await Reservation.create({
      userId: req.user.id,
      name: String(name),
      phone: String(phone),
      email: String(email).toLowerCase(),
      guests: guestsCount,
      date: String(date),
      time: normalizedTime,
      occasion: occasion || "Casual Dining",
      notes: notes || "",
    });

    return ok(
      res,
      {
        _id: String(reservation._id),
        createdAt: reservation.createdAt,
        status: reservation.status,
        name: reservation.name,
        phone: reservation.phone,
        email: reservation.email,
        guests: reservation.guests,
        date: reservation.date,
        time: reservation.time,
        occasion: reservation.occasion,
        notes: reservation.notes,
      },
      201,
    );
  } catch (error) {
    return fail(
      res,
      "RESERVATION_CREATE_FAILED",
      error.message || "Unable to create reservation",
      500,
    );
  }
};

export const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50);

    const data = reservations.map((reservation) => ({
      _id: String(reservation._id),
      createdAt: reservation.createdAt,
      status: reservation.status,
      name: reservation.name,
      phone: reservation.phone,
      email: reservation.email,
      guests: reservation.guests,
      date: reservation.date,
      time: reservation.time,
      occasion: reservation.occasion,
      notes: reservation.notes,
    }));

    return ok(res, data, 200);
  } catch (error) {
    return fail(
      res,
      "RESERVATION_LIST_FAILED",
      error.message || "Unable to fetch reservations",
      500,
    );
  }
};

export const cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        status: "Cancelled",
      },
      { new: true },
    );

    if (!reservation) {
      return fail(res, "RESERVATION_NOT_FOUND", "Reservation not found", 404);
    }

    return ok(
      res,
      {
        _id: String(reservation._id),
        status: reservation.status,
      },
      200,
    );
  } catch (error) {
    return fail(
      res,
      "RESERVATION_CANCEL_FAILED",
      error.message || "Unable to cancel reservation",
      500,
    );
  }
};
