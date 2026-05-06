import { getFirebaseAdmin } from "../security/firebaseAdmin.js";
import { logger } from "../utils/logger.js";

const buildOrderNotificationPayload = ({
  orderId,
  totalAmount,
  paymentStatus,
}) => ({
  notification: {
    title: "Order placed successfully",
    body: `Your order ${orderId ? `#${orderId}` : ""} was placed successfully${
      paymentStatus ? ` (${paymentStatus})` : ""
    }. Total: Rs ${totalAmount}`.trim(),
  },
  webpush: {
    fcmOptions: {
      link: "/notifications",
    },
  },
});

export const sendOrderPlacedPush = async ({
  token,
  orderId,
  totalAmount,
  paymentStatus,
}) => {
  const normalizedToken = String(token || "").trim();

  if (!normalizedToken) {
    return false;
  }

  const admin = await getFirebaseAdmin();
  if (!admin) {
    logger.warn("fcm_not_configured", { orderId });
    return false;
  }

  try {
    await admin.messaging().send({
      token: normalizedToken,
      ...buildOrderNotificationPayload({ orderId, totalAmount, paymentStatus }),
    });

    logger.info("fcm_order_notification_sent", { orderId });
    return true;
  } catch (error) {
    logger.warn("fcm_order_notification_failed", {
      orderId,
      message: error?.message || String(error),
    });
    return false;
  }
};
