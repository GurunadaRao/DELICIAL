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

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  // Initialize authentication and validate session
  useEffect(() => {
    // Validate existing session
    validateSession();

    const hasVisited = localStorage.getItem("hasVisitedDelicial");
    if (!hasVisited) {
      localStorage.setItem("hasVisitedDelicial", "true");
    } else {
      // If user has visited before, show loading for a shorter time
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    }
  }, []);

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
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/Payment" element={<Checkout />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        {dropdownRoutes.map((item) => (
          <Route key={item.path} path={item.path} element={<DropdownPage />} />
        ))}
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <ChatbotWidget />
    </>
  );
}

export default App;
