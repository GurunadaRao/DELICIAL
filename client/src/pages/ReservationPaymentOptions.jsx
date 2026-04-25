import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BadgeIndianRupee,
  CreditCard,
  Landmark,
  Smartphone,
  Wallet,
} from "lucide-react";

const paymentMethods = [
  {
    id: "upi",
    title: "Google Pay",
    detail: "**** **** 7667",
    icon: Smartphone,
    brandClass: "bg-emerald-50 text-emerald-700",
    fee: 0,
  },
  {
    id: "card",
    title: "Credit Card",
    detail: "**** **** 1124",
    icon: CreditCard,
    brandClass: "bg-amber-50 text-amber-700",
    fee: 2,
  },
  {
    id: "wallet",
    title: "PayPal",
    detail: "**** **** 2465",
    icon: Wallet,
    brandClass: "bg-blue-50 text-blue-700",
    fee: 1,
  },
  {
    id: "netbanking",
    title: "Net Banking",
    detail: "Linked account",
    icon: Landmark,
    brandClass: "bg-violet-50 text-violet-700",
    fee: 1.5,
  },
];

export default function ReservationPaymentOptions() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[0].id);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const reservation = location.state?.reservation || null;
  const amount = Number(location.state?.amount || 60);

  const selectedMethodData = useMemo(
    () => paymentMethods.find((item) => item.id === selectedMethod),
    [selectedMethod],
  );

  const transferAmount = amount;
  const additionalCost = Number(selectedMethodData?.fee || 0);
  const discount = promoApplied ? 1 : 0;
  const totalAmount = Math.max(0, transferAmount + additionalCost - discount);

  if (!reservation) {
    navigate("/reservation", { replace: true });
    return null;
  }

  const confirmPayment = () => {
    navigate("/reservation", {
      replace: true,
      state: {
        reservationPaymentSuccess: {
          reservationId: reservation._id,
          restaurantName: reservation.restaurantName,
          date: reservation.date,
          time: reservation.time,
          amount,
          totalAmount,
          paymentMethod: selectedMethodData?.title || "Online",
        },
      },
    });
  };

  const applyPromoCode = () => {
    const normalized = promoCode.trim().toUpperCase();
    if (!normalized) {
      setPromoApplied(false);
      return;
    }

    setPromoApplied(normalized === "DELICIAL60");
  };

  return (
    <div className="min-h-screen bg-[#f1f2f4] py-4 px-3 sm:py-8">
      <main className="mx-auto w-full max-w-md rounded-3xl bg-white p-4 sm:p-5 shadow-lg">
        <header className="mb-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/reservation")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-700 hover:bg-stone-100"
            aria-label="Go back"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <p className="text-base font-bold text-stone-900">Payment Method</p>
            <p className="text-xs text-stone-500">
              {reservation.restaurantName} • {reservation.date}{" "}
              {reservation.time}
            </p>
          </div>
        </header>

        <section className="space-y-3">
          {paymentMethods.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedMethod === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedMethod(item.id)}
                className={`w-full rounded-xl border px-3 py-3 text-left transition ${
                  isSelected
                    ? "border-stone-300 bg-stone-50"
                    : "border-stone-200 bg-white hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${item.brandClass}`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-stone-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-stone-400">{item.detail}</p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                      isSelected
                        ? "border-stone-900"
                        : "border-stone-300 bg-white"
                    }`}
                  >
                    {isSelected ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-900" />
                    ) : null}
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        <section className="mt-5 rounded-2xl bg-[#d5ad43] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-lg bg-white/20 px-2 py-1 text-xs font-semibold text-white">
              Promo Code
            </span>
            <input
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="DELICIAL60"
              className="h-9 flex-1 rounded-lg border border-transparent bg-white/85 px-3 text-sm text-stone-900 outline-none focus:border-stone-900/20"
            />
            <button
              type="button"
              onClick={applyPromoCode}
              className="h-9 rounded-lg bg-[#111126] px-4 text-sm font-semibold text-white"
            >
              Apply
            </button>
          </div>
          {promoCode.trim() ? (
            <p className="mt-1 text-xs text-white/90">
              {promoApplied
                ? "Promo applied: Rs 1 discount"
                : "Invalid code. Try DELICIAL60"}
            </p>
          ) : null}
        </section>

        <section className="mt-5 space-y-2.5 text-sm">
          <PriceRow
            label="Transfer Amount"
            value={`Rs ${transferAmount.toFixed(2)}`}
          />
          <PriceRow
            label="Additional Cost"
            value={`Rs ${additionalCost.toFixed(2)}`}
          />
          {promoApplied ? (
            <PriceRow
              label="Promo Discount"
              value={`- Rs ${discount.toFixed(2)}`}
            />
          ) : null}
          <div className="mt-2 border-t border-dashed border-stone-300 pt-2">
            <PriceRow
              label="Total"
              value={`Rs ${totalAmount.toFixed(2)}`}
              isStrong
            />
          </div>
        </section>

        <button
          type="button"
          onClick={confirmPayment}
          className="mt-6 w-full rounded-2xl bg-[#111126] py-3.5 text-base font-semibold text-white shadow-sm hover:bg-[#1a1a35]"
        >
          Pay
        </button>
      </main>
    </div>
  );
}

function PriceRow({ label, value, isStrong = false }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-stone-500">{label}</span>
      <span
        className={
          isStrong ? "font-bold text-stone-900" : "font-semibold text-stone-700"
        }
      >
        {value}
      </span>
    </div>
  );
}
