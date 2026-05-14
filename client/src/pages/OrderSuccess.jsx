import React, { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { 
  CheckCircle2, 
  Clock3, 
  Home, 
  Utensils, 
  Package, 
  ChefHat, 
  MapPin,
  ArrowRight,
  Download,
  Share2
} from "lucide-react";
import { motion } from "framer-motion";
import { getJSON } from "../utils/storage";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const fallbackOrder = useMemo(() => getJSON("lastOrder", null), []);

  const orderData = location.state?.orderData || fallbackOrder;
  const deliveryAddress = location.state?.deliveryAddress || null;
  const paymentMethod = location.state?.paymentMethod || "cod";

  const handleDownloadReceipt = () => {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <title>Receipt - #${orderData._id?.slice(-8).toUpperCase()}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
            body { font-family: 'Inter', sans-serif; padding: 40px; color: #1c1917; background: #fff; max-width: 600px; margin: 0 auto; }
            .header { text-align: center; border-bottom: 4px solid #dc2626; padding-bottom: 30px; margin-bottom: 30px; }
            .logo { font-size: 32px; font-weight: 900; letter-spacing: -1px; color: #dc2626; }
            .subtitle { font-size: 14px; color: #57534e; text-transform: uppercase; letter-spacing: 2px; margin-top: 5px; }
            .info-grid { display: grid; grid-template-cols: 1fr 1fr; gap: 20px; margin-bottom: 40px; font-size: 14px; }
            .info-label { color: #78716c; text-transform: uppercase; font-size: 11px; font-weight: 700; margin-bottom: 4px; }
            .info-value { font-weight: 700; }
            .items-table { w-full; margin-bottom: 30px; border-collapse: collapse; width: 100%; }
            .items-table th { text-align: left; border-bottom: 2px solid #e7e5e4; padding: 12px 0; font-size: 12px; color: #78716c; text-transform: uppercase; }
            .items-table td { padding: 16px 0; border-bottom: 1px solid #f5f5f4; font-size: 15px; }
            .total-section { margin-top: 30px; border-top: 2px solid #1c1917; padding-top: 20px; text-align: right; }
            .total-label { font-size: 14px; color: #57534e; }
            .total-amount { font-size: 32px; font-weight: 900; color: #dc2626; }
            .footer { margin-top: 60px; text-align: center; color: #a8a29e; font-size: 12px; line-height: 1.6; }
            @media print { body { padding: 0; } .no-print { display: none; } }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">DELICIAL</div>
            <div class="subtitle">Signature Dining Experience</div>
          </div>
          
          <div class="info-grid">
            <div>
              <div class="info-label">Order ID</div>
              <div class="info-value">#${orderData._id}</div>
            </div>
            <div style="text-align: right;">
              <div class="info-label">Date & Time</div>
              <div class="info-value">${new Date(orderData.createdAt).toLocaleString()}</div>
            </div>
            <div>
              <div class="info-label">Customer</div>
              <div class="info-value">${deliveryAddress?.name || 'Guest'}</div>
            </div>
            <div style="text-align: right;">
              <div class="info-label">Payment Method</div>
              <div class="info-value">${paymentMethod === 'online' ? 'Credit/Debit Card' : 'Cash on Delivery'}</div>
            </div>
          </div>

          <table class="items-table">
            <thead>
              <tr>
                <th>Item Description</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${orderData.orderItems?.map(item => `
                <tr>
                  <td>
                    <div class="info-value">${item.name}</div>
                  </td>
                  <td style="text-align: center;">${item.qty}</td>
                  <td style="text-align: right;">₹${item.price * item.qty}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="total-section">
            <div class="total-label">Grand Total</div>
            <div class="total-amount">₹${orderData.totalAmount}</div>
          </div>

          <div class="footer">
            <p>Thank you for choosing Delicial. We hope you enjoy your meal!</p>
            <p>For support, please contact us at support@delicial.com</p>
            <p style="margin-top: 20px; font-weight: bold; color: #78716c;">© ${new Date().getFullYear()} Delicial Restaurant Group</p>
          </div>
        </body>
      </html>
    `;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `DELICIAL_Receipt_${orderData._id?.slice(-8).toUpperCase()}.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!orderData) {
    navigate("/");
    return null;
  }

  const eta = new Date();
  eta.setMinutes(eta.getMinutes() + 40);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const timelineSteps = [
    { icon: Package, label: "Order Placed", status: "completed", time: "Just now" },
    { icon: CheckCircle2, label: "Confirmed", status: "completed", time: "Just now" },
    { icon: ChefHat, label: "Preparing", status: "active", time: "In progress" },
    { icon: MapPin, label: "Delivery", status: "pending", time: "Est. 40 mins" },
  ];

  return (
    <div className="min-h-screen bg-surface-container py-12 px-4 sm:px-6 lg:px-8 selection:bg-primary-container selection:text-on-primary-container">
      <motion.div 
        className="max-w-5xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Header Section */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <div className="relative inline-block">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
              className="w-48 h-48 mx-auto mb-6 relative z-10"
            >
              <img 
                src="/order-success.png" 
                alt="Celebration" 
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </motion.div>
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-primary/20 rounded-full blur-3xl -z-10"
            />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-on-surface tracking-tighter mb-4">
            Bon Appétit, <span className="text-primary italic">Success!</span>
          </h1>
          <p className="text-on-surface-variant text-lg max-w-xl mx-auto">
            Your culinary journey has begun. Our master chefs are now crafting your signature selection with precision and care.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content: Timeline & Summary */}
          <div className="lg:col-span-2 space-y-8">
            {/* Live Progress Card */}
            <motion.div variants={itemVariants}>
              <Card className="p-8 !rounded-[32px] border-none shadow-xl bg-surface relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                  <Clock3 size={120} />
                </div>
                
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <h2 className="text-2xl font-bold text-on-surface">Order Tracking</h2>
                    <p className="text-on-surface-variant">ID: #{orderData._id?.slice(-8).toUpperCase()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase font-black tracking-widest text-primary mb-1">Estimated Arrival</p>
                    <p className="text-2xl font-black text-on-surface">
                      {eta.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute top-5 left-5 right-5 h-0.5 bg-outline-variant hidden md:block" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                    {timelineSteps.map((step, idx) => (
                      <div key={idx} className="flex md:flex-col items-center gap-4 md:gap-3 text-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-500 ${
                          step.status === 'completed' ? 'bg-primary text-on-primary' : 
                          step.status === 'active' ? 'bg-primary-container text-primary animate-pulse shadow-lg' : 
                          'bg-surface-container-highest text-on-surface-variant'
                        }`}>
                          <step.icon size={20} />
                        </div>
                        <div>
                          <p className={`font-bold text-sm ${step.status === 'active' ? 'text-primary' : 'text-on-surface'}`}>
                            {step.label}
                          </p>
                          <p className="text-[10px] uppercase font-black tracking-tighter opacity-50">
                            {step.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Order Items List */}
            <motion.div variants={itemVariants}>
              <Card className="p-8 !rounded-[32px] border-none shadow-lg bg-surface">
                <h3 className="text-xl font-bold text-on-surface mb-6 flex items-center gap-2">
                  <Utensils size={20} className="text-primary" />
                  Order Summary
                </h3>
                <div className="space-y-4">
                  {orderData.orderItems?.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-xl bg-surface-container overflow-hidden border border-outline-variant group-hover:border-primary transition-colors">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-primary opacity-20">
                            <Utensils size={20} />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-on-surface leading-tight">{item.name}</p>
                        <p className="text-sm text-on-surface-variant">Qty: {item.qty}</p>
                      </div>
                      <p className="font-black text-on-surface">₹{item.price * item.qty}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-outline-variant">
                  <div className="flex justify-between items-center">
                    <p className="text-on-surface-variant font-medium">Grand Total</p>
                    <p className="text-3xl font-black text-primary">₹{orderData.totalAmount}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar: Delivery & Actions */}
          <div className="space-y-8">
            {/* Delivery Info Card */}
            <motion.div variants={itemVariants}>
              <Card className="p-6 !rounded-[32px] border-none shadow-lg bg-on-surface text-surface">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <MapPin size={18} className="text-primary" />
                  Delivery Location
                </h3>
                {deliveryAddress ? (
                  <div className="space-y-3">
                    <p className="font-bold text-lg leading-tight">{deliveryAddress.name}</p>
                    <div className="text-surface-variant/70 text-sm space-y-1">
                      <p>{deliveryAddress.street}</p>
                      <p>{deliveryAddress.city} - {deliveryAddress.pincode}</p>
                      <p className="pt-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        {deliveryAddress.phone}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-surface-variant/50 text-sm italic">Dine-in or Takeaway order</p>
                )}
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={itemVariants} className="space-y-3">
              <Button 
                variant="filled" 
                className="w-full h-16 !rounded-2xl text-lg font-black group"
                iconSuffix={ArrowRight}
                onClick={() => navigate("/")}
              >
                Continue Exploring
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outlined" 
                  className="!rounded-2xl h-14 !border-outline-variant hover:!bg-surface-container"
                  iconPrefix={Download}
                  onClick={handleDownloadReceipt}
                >
                  Receipt
                </Button>
                <Button 
                  variant="outlined" 
                  className="!rounded-2xl h-14 !border-outline-variant hover:!bg-surface-container"
                  iconPrefix={Share2}
                >
                  Share
                </Button>
              </div>
            </motion.div>

            {/* Support Help */}
            <motion.div variants={itemVariants}>
              <Card className="p-5 !rounded-3xl border border-dashed border-outline-variant bg-transparent text-center">
                <p className="text-sm text-on-surface-variant">
                  Need to change something? 
                  <button className="text-primary font-bold ml-1 hover:underline">Contact Support</button>
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default OrderSuccess;
