import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import LoadingPage from "./components/LoadingPage";
import { dropdownRoutes } from "./pages/dropdownConfig";
import { validateSession } from "./utils/auth";
import { useAuthStore } from "./store/authStore";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthRedirectRoute from "./components/AuthRedirectRoute";
import { subscribeToForegroundFcmMessages } from "./utils/fcm";

const Home = lazy(() => import("./pages/Home"));
const Menu = lazy(() => import("./pages/Menu"));
const QrMenu = lazy(() => import("./pages/QrMenu"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const PaymentPage = lazy(() => import("./components/Payment"));
const Checkout = lazy(() => import("./pages/Payment"));
const Reservation = lazy(() => import("./pages/Reservation"));
const ReservationPaymentOptions = lazy(
  () => import("./pages/ReservationPaymentOptions"),
);
const Notifications = lazy(() => import("./pages/Notifications"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const ErrorPage = lazy(() => import("./pages/ErrorPage"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const DropdownPage = lazy(() => import("./pages/DropdownPage"));
const Profile = lazy(() => import("./pages/Profile"));
const OurStory = lazy(() => import("./pages/OurStory"));
const Chefs = lazy(() => import("./pages/Chefs"));
const KitchenStandards = lazy(() => import("./pages/KitchenStandards"));
const EmailSupport = lazy(() => import("./pages/EmailSupport"));
const PhoneSupport = lazy(() => import("./pages/PhoneSupport"));
const ContactLocation = lazy(() => import("./pages/ContactLocation"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-container px-4">
      <div className="text-center space-y-4">
        <div className="mx-auto h-12 w-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        <p className="text-sm font-medium text-on-surface-variant">
          Loading page...
        </p>
      </div>
    </div>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const hydrateFromStorage = useAuthStore((state) => state.hydrateFromStorage);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  // Initialize authentication and validate session
  useEffect(() => {
    // Validate existing session
    validateSession();
    hydrateFromStorage();

    let unsubscribeFcm = () => {};

    subscribeToForegroundFcmMessages((payload) => {
      const title = payload?.notification?.title || "New notification";
      const body = payload?.notification?.body || "You have a new update.";
      toast.success(`${title}: ${body}`);
    })
      .then((unsubscribe) => {
        unsubscribeFcm = unsubscribe;
      })
      .catch(() => {});

    const hasVisited = localStorage.getItem("hasVisitedDelicial");
    if (!hasVisited) {
      localStorage.setItem("hasVisitedDelicial", "true");
    } else {
      // If user has visited before, show loading for a shorter time
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    }

    return () => {
      unsubscribeFcm();
    };
  }, [hydrateFromStorage]);

  if (isLoading) {
    return <LoadingPage onLoadingComplete={handleLoadingComplete} />;
  }

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#363636",
            color: "#fff",
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: "#4ade80",
              secondary: "#fff",
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/:section" element={<Dashboard />} />
          <Route path="/pay" element={<PaymentPage />} />
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/qr-menu" element={<QrMenu />} />
          <Route path="/public-menu" element={<QrMenu />} />
          <Route
            path="/login"
            element={
              <AuthRedirectRoute>
                <Login />
              </AuthRedirectRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <AuthRedirectRoute>
                <Signup />
              </AuthRedirectRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Payment"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reservation"
            element={
              <ProtectedRoute>
                <Reservation />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reservation/payment-options"
            element={
              <ProtectedRoute>
                <ReservationPaymentOptions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/about/our-story" element={<OurStory />} />
          <Route path="/about/chefs" element={<Chefs />} />
          <Route
            path="/about/kitchen-standards"
            element={<KitchenStandards />}
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact/email-support" element={<EmailSupport />} />
          <Route path="/contact/phone" element={<PhoneSupport />} />
          <Route path="/contact/location" element={<ContactLocation />} />
          <Route
            path="/checkout/order-summary"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout/address"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout/payment-method"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          {dropdownRoutes
            .filter(
              (item) =>
                !item.path.startsWith("/about/") &&
                !item.path.startsWith("/contact/") &&
                !item.path.startsWith("/checkout/"),
            )
            .map((item) => (
              <Route
                key={item.path}
                path={item.path}
                element={<DropdownPage />}
              />
            ))}
          <Route
            path="/order-success"
            element={
              <ProtectedRoute>
                <OrderSuccess />
              </ProtectedRoute>
            }
          />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
