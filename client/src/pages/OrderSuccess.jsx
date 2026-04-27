import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2, Clock3, Home, Utensils } from "lucide-react";
import { motion } from "framer-motion";
import { getJSON } from "../utils/storage";
import StorysetIllustration from "../components/StorysetIllustration";
import { storysetIllustrations } from "../data/storysetIllustrations";

void motion;

function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const fallbackOrder = useMemo(() => getJSON("lastOrder", null), []);

  const orderData = location.state?.orderData || fallbackOrder;
  const deliveryAddress = location.state?.deliveryAddress || null;
  const paymentMethod = location.state?.paymentMethod || "cod";

  if (!orderData) {
    navigate("/");
    return null;
  }

  const eta = new Date();
  eta.setMinutes(eta.getMinutes() + 40);

  return (
    <div className="min-h-screen bg-stone-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm text-center"
        >
          <div className="mx-auto mb-4 max-w-[240px]">
            <StorysetIllustration
              src={storysetIllustrations.orderSuccess.src}
              alt="Order success illustration"
              sourcePage={storysetIllustrations.orderSuccess.sourcePage}
              className="w-full h-auto object-contain"
            />
          </div>
          <CheckCircle2 className="mx-auto text-green-600" size={68} />
          <h1 className="mt-4 text-4xl font-black text-stone-900">
            Order Confirmed
          </h1>
          <p className="mt-2 text-stone-600">
            Your order is in queue and the kitchen has started preparing it.
          </p>
        </motion.section>

        <section className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-stone-900">Order Details</h2>
            <div className="mt-4 space-y-2 text-sm">
              <Row label="Order ID" value={`#${orderData._id}`} />
              <Row
                label="Date"
                value={new Date(orderData.createdAt).toLocaleString()}
              />
              <Row
                label="Payment"
                value={
                  paymentMethod === "online" ? "Online" : "Cash On Delivery"
                }
              />
              <Row label="Status" value={orderData.paymentStatus} />
              <Row label="Total" value={`₹${orderData.totalAmount}`} strong />
            </div>

            <h3 className="mt-5 text-base font-semibold text-stone-900">
              Items
            </h3>
            <div className="mt-2 space-y-2">
              {orderData.orderItems?.map((item, index) => (
                <div
                  key={`${item.name}-${index}`}
                  className="flex justify-between text-sm text-stone-700"
                >
                  <span>
                    {item.name} x{item.qty}
                  </span>
                  <span>₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-stone-900">Delivery</h2>
            <div className="mt-4 rounded-xl bg-stone-100 p-4">
              <p className="inline-flex items-center gap-2 text-stone-700">
                <Clock3 size={16} /> Estimated arrival
              </p>
              <p className="mt-1 font-semibold text-stone-900">
                {eta.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>

            {deliveryAddress ? (
              <div className="mt-4 text-sm text-stone-700 space-y-1">
                <p className="font-semibold text-stone-900">
                  {deliveryAddress.name}
                </p>
                <p>{deliveryAddress.phone}</p>
                <p>{deliveryAddress.email}</p>
                <p>{deliveryAddress.street}</p>
                {deliveryAddress.landmark ? (
                  <p>Landmark: {deliveryAddress.landmark}</p>
                ) : null}
                <p>
                  {deliveryAddress.city} - {deliveryAddress.pincode}
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm text-stone-500">
                Delivery details are not available in this session.
              </p>
            )}
          </div>
        </section>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-white font-semibold hover:bg-red-700"
          >
            <Home size={17} /> Back Home
          </button>
          <button
            onClick={() => navigate("/menu")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3 text-stone-800 font-semibold hover:border-red-300 hover:text-red-600"
          >
            <Utensils size={17} /> Order Again
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, strong = false }) {
  return (
    <div className="flex justify-between">
      <span className="text-stone-500">{label}</span>
      <span className={strong ? "font-bold text-stone-900" : "text-stone-800"}>
        {value}
      </span>
    </div>
  );
}

export default OrderSuccess;
