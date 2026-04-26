import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";
import PaymentPage from "./components/Payment";
import Checkout from "./pages/Payment";
import Reservation from "./pages/Reservation";
import ReservationPaymentOptions from "./pages/ReservationPaymentOptions";
import Notifications from "./pages/Notifications";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ErrorPage from "./pages/ErrorPage";
import LoadingPage from "./components/LoadingPage";
import OrderSuccess from "./pages/OrderSuccess";
import ProductPage from "./pages/ProductPage";
import DropdownPage from "./pages/DropdownPage";
import { dropdownRoutes } from "./pages/dropdownConfig";
import ChatbotWidget from "./components/ChatbotWidget";
import { validateSession } from "./utils/auth";
import Profile from "./pages/Profile";
import OurStory from "./pages/OurStory";
import Chefs from "./pages/Chefs";
import KitchenStandards from "./pages/KitchenStandards";
import EmailSupport from "./pages/EmailSupport";
import PhoneSupport from "./pages/PhoneSupport";
import ContactLocation from "./pages/ContactLocation";
import { useAuthStore } from "./store/authStore";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthRedirectRoute from "./components/AuthRedirectRoute";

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

    const hasVisited = localStorage.getItem("hasVisitedDelicial");
    if (!hasVisited) {
      localStorage.setItem("hasVisitedDelicial", "true");
    } else {
      // If user has visited before, show loading for a shorter time
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    }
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
      <Routes>
        <Route path="/pay" element={<PaymentPage />} />
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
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
        <Route path="/about/kitchen-standards" element={<KitchenStandards />} />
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
      <ChatbotWidget />
    </>
  );
}

export default App;
