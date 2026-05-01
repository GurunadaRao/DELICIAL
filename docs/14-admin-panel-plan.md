# 14 Admin Panel Implementation Plan

## Overview

This document outlines the comprehensive plan for implementing the admin panel for DELICIAL, a restaurant management platform. The admin panel will enable restaurant operators to manage all aspects of the business including orders, menu, reservations, customers, analytics, and staff.

---

## 1. Current State Analysis

### What Exists ✅

- **Frontend Structure**: React 19 + Vite with a two-level sidebar navigation (icon rail + detail panel)
- **9 Navigation Sections**: Overview, Orders, Menu, Kitchen, Inventory, Customers, Analytics, Staff, Settings
- **Backend Foundation**: Express.js with MongoDB, authentication system (Firebase + JWT), existing models for products, orders, reservations, users
- **Database Schemas**: Well-defined schemas for AuthUser, Product, Order, Reservation, Cart, ContactSubmission
- **API Contracts**: RESTful API structure at `/api/v1` with standard response envelope

### What's Missing ❌

- **Admin-specific Backend APIs**: No CRUD operations for products, no order management endpoints for admins
- **Data-driven Dashboard**: Current Admin.jsx uses localStorage mock data
- **Real-time Features**: No WebSocket/polling for live order updates
- **Role-based Access Control**: Admin routes not protected by role verification
- **Admin UI Pages**: Only sidebar navigation exists; content areas are placeholder/mock data

### Current UI Extraction

The current admin panel is rendered at `/admin` through `Dashboard.jsx -> SidebarComponent -> Admin.jsx`. The sidebar is not routed yet; it is a static navigation shell with top-level tabs on the icon rail and nested sub-tabs in the detail panel.

#### Top-Level Tabs

- Overview
- Orders
- Menu
- Kitchen
- Inventory
- Customers
- Analytics
- Staff
- Settings

#### Nested Tabs / Sub Tabs

**Overview**

- Today
- Quick Actions

**Orders**

- Live Orders
  - Dine-In
    - Table 5 - Preparing
    - Table 2 - Served
  - Takeaway
    - #102 Ready
    - #103 Preparing
  - Delivery
    - #104 Out for delivery
    - #105 Packed
- Order Status
  - Pending
  - Preparing
  - Ready
  - Completed
  - Cancelled

**Menu**

- Categories
  - Starters
    - Paneer Tikka
    - Chicken Wings
  - Main Course
    - Biryani
    - Butter Chicken
  - Beverages
    - Coke
    - Lassi
- Actions
  - Add Item
  - Edit Menu
  - Availability Toggle

**Kitchen**

- Prep Queue
  - High Priority
    - Order #110
    - Order #111
  - Normal
    - Order #112
- Stations
  - Grill
  - Fryer
  - Desserts

**Inventory**

- Stock
  - Low Stock
    - Tomatoes
    - Chicken
  - Out of Stock
    - Paneer
- Suppliers
  - Local Vendor
  - Wholesale Market

**Customers**

- Segments
  - Regulars
  - New Customers
  - VIP
- Actions
  - Send Offer
  - Feedback

**Analytics**

- Sales
  - Daily Sales
  - Top Items
  - Peak Hours
- Performance
  - Order Time Avg
  - Staff Efficiency

**Staff**

- Roles
  - Chefs
  - Waiters
  - Managers
- Management
  - Attendance
  - Shifts

**Settings**

- Restaurant
  - Profile
  - Opening Hours
- System
  - Payments
  - Integrations

---

## 2. Admin Panel Features

### 2.1 Dashboard / Overview

**Purpose**: Real-time snapshot of restaurant operations

| Widget                     | Data Source                         | Refresh Rate |
| -------------------------- | ----------------------------------- | ------------ |
| Total Orders (Today)       | Order collection, filtered by date  | Real-time    |
| Revenue (Today/Week/Month) | Order.totalAmount aggregation       | Real-time    |
| Active Tables              | Reservation + Order cross-reference | 30s          |
| Pending Orders Count       | Order.status = 'Placed'             | Real-time    |
| Quick Actions              | Navigation shortcuts                | N/A          |

**Quick Actions**:

- New Walk-in Order
- Add Menu Item
- Assign Table
- View Kitchen Queue

### 2.2 Orders Management

**Purpose**: Full order lifecycle management

**Features**:

- **Order List View** with filters:
  - Order Type: Dine-In / Takeaway / Delivery
  - Status: Pending / Preparing / Ready / Delivered / Cancelled
  - Date Range
  - Payment Status
- **Order Detail View**:
  - Customer info (name, phone, email)
  - Order items with quantities and prices
  - Delivery address (if applicable)
  - Payment status and method
  - Status change workflow
- **Bulk Actions**:
  - Mark multiple orders as Ready
  - Export orders to CSV
- **Real-time Updates**: New order notifications

### 2.3 Menu Management

**Purpose**: Complete product catalog administration

**Features**:

- **Category Management**:
  - Create/Edit/Delete categories
  - Reorder categories
- **Product CRUD**:
  - Name, description, long description
  - Pricing (current + original for discounts)
  - Images (multiple)
  - Dietary tags (veg, spicy, sweet, chill)
  - Availability toggle
  - Preparation time, serving size, calories
  - Allergens and ingredients
  - Customization options (spice levels, sides, extras)
- **Bulk Operations**:
  - Bulk availability toggle
  - Bulk price updates
  - Import/Export via CSV

### 2.4 Kitchen Display System (KDS)

**Purpose**: Real-time kitchen order queue

**Features**:

- **Priority Queue**:
  - High Priority (VIP, long wait times)
  - Normal Priority (FIFO)
- **Station Assignment**:
  - Grill Station
  - Fryer Station
  - Desserts Station
  - Custom stations
- **Order Cards** showing:
  - Order number and type (dine-in/takeaway/delivery)
  - Items with modifiers
  - Time elapsed since order
  - Table number (if dine-in)
- **Actions**:
  - Mark item as started
  - Mark item as complete
  - Bump order to next station
  - Print ticket

### 2.5 Inventory Management

**Purpose**: Track stock levels and supplier orders

**Features**:

- **Stock Tracking**:
  - Ingredient/item inventory
  - Low stock alerts (configurable thresholds)
  - Out of stock alerts
  - Usage tracking (linked to menu items sold)
- **Supplier Management**:
  - Supplier contact info
  - Order history per supplier
  - Reorder suggestions
- **Reports**:
  - Stock valuation
  - Usage trends
  - Waste tracking

### 2.6 Customer Management

**Purpose**: Customer insights and engagement

**Features**:

- **Customer Segments**:
  - Regulars (3+ orders)
  - New Customers (1 order)
  - VIP (high spenders)
- **Customer Profile**:
  - Order history
  - Preferences and allergies
  - Total spend
  - Last visit date
- **Marketing Actions**:
  - Send promotional offers
  - Request feedback
  - Loyalty program (future)

### 2.7 Analytics Dashboard

**Purpose**: Data-driven business insights

**Features**:

- **Sales Analytics**:
  - Daily/Weekly/Monthly revenue charts
  - Top-selling items
  - Peak hours analysis
  - Order type distribution
- **Performance Metrics**:
  - Average order preparation time
  - Order completion rate
  - Cancellation rate
  - Customer retention rate
- **Financial Reports**:
  - Revenue by payment method
  - Discounts and promotions impact
  - Tax reports

### 2.8 Staff Management

**Purpose**: Team coordination and scheduling

**Features**:

- **Staff Directory**:
  - Role-based listing (Chefs, Waiters, Managers)
  - Contact information
  - Assigned stations/sections
- **Attendance Tracking**:
  - Clock in/out
  - Hours worked
  - Absence management
- **Shift Scheduling**:
  - Weekly schedule view
  - Shift swapping
  - Overtime tracking

### 2.9 Settings

**Purpose**: System configuration

**Features**:

- **Restaurant Profile**:
  - Name, address, contact
  - Opening hours
  - Tax settings
- **Payment Configuration**:
  - Stripe integration status
  - COD settings
  - Tip options
- **Integrations**:
  - Google Business
  - Social media links
  - Delivery partners (future)

---

## 3. Technical Architecture

### 3.1 Backend API Design

#### New Admin API Endpoints

```
# Admin Dashboard
GET    /api/v1/admin/stats              # Dashboard statistics
GET    /api/v1/admin/orders/summary     # Orders summary with filters

# Orders (Admin)
GET    /api/v1/admin/orders             # List all orders (paginated, filtered)
GET    /api/v1/admin/orders/:id         # Get order details
PATCH  /api/v1/admin/orders/:id/status  # Update order status
PATCH  /api/v1/admin/orders/:id         # Update order details

# Products (Admin)
GET    /api/v1/admin/products           # List products (with admin fields)
POST   /api/v1/admin/products           # Create product
GET    /api/v1/admin/products/:id       # Get product
PATCH  /api/v1/admin/products/:id       # Update product
DELETE /api/v1/admin/products/:id       # Delete product
POST   /api/v1/admin/products/bulk      # Bulk operations

# Categories (Admin)
GET    /api/v1/admin/categories         # List categories
POST   /api/v1/admin/categories         # Create category
PATCH  /api/v1/admin/categories/:id     # Update category
DELETE /api/v1/admin/categories/:id     # Delete category

# Reservations (Admin)
GET    /api/v1/admin/reservations       # List reservations
PATCH  /api/v1/admin/reservations/:id   # Update reservation status

# Customers (Admin)
GET    /api/v1/admin/customers          # List customers (paginated)
GET    /api/v1/admin/customers/:id      # Get customer with order history

# Analytics (Admin)
GET    /api/v1/admin/analytics/sales    # Sales analytics
GET    /api/v1/admin/analytics/items    # Item performance

# Contact Submissions (Admin)
GET    /api/v1/admin/contact            # List contact messages
PATCH  /api/v1/admin/contact/:id/status # Update message status
```

#### Middleware Requirements

- `requireAuth`: Verify JWT token
- `requireAdmin`: Verify user role === 'admin'
- `validateRequest`: Input validation using schemas
- `uploadImage`: Handle image uploads for products

### 3.2 Frontend Architecture

#### New Component Structure

```
client/src/
├── admin/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── StatCard.jsx
│   │   │   ├── OrdersChart.jsx
│   │   │   └── QuickActions.jsx
│   │   ├── Orders/
│   │   │   ├── OrderList.jsx
│   │   │   ├── OrderCard.jsx
│   │   │   ├── OrderFilters.jsx
│   │   │   └── OrderDetail.jsx
│   │   ├── Menu/
│   │   │   ├── ProductForm.jsx
│   │   │   ├── ProductList.jsx
│   │   │   ├── CategoryManager.jsx
│   │   │   └── ImageUploader.jsx
│   │   ├── Kitchen/
│   │   │   ├── KitchenQueue.jsx
│   │   │   ├── OrderTicket.jsx
│   │   │   └── StationBoard.jsx
│   │   ├── Customers/
│   │   │   ├── CustomerList.jsx
│   │   │   └── CustomerProfile.jsx
│   │   └── Analytics/
│   │       ├── SalesChart.jsx
│   │       └── TopItemsChart.jsx
│   ├── hooks/
│   │   ├── useAdminOrders.js
│   │   ├── useAdminProducts.js
│   │   └── useDashboardStats.js
│   ├── services/
│   │   └── adminApi.js
│   └── pages/
│       ├── AdminDashboard.jsx
│       ├── AdminOrders.jsx
│       ├── AdminMenu.jsx
│       ├── AdminKitchen.jsx
│       └── AdminSettings.jsx
```

#### State Management

- **Zustand stores** for:
  - Admin authentication state
  - Dashboard real-time data
  - Order filtering state
  - Menu editing state

#### Real-time Updates

- **WebSocket** or **Server-Sent Events** for:
  - New order notifications
  - Order status changes
  - Kitchen queue updates

### 3.3 Database Considerations

#### New Collections (if needed)

```javascript
// Inventory Item
const inventoryItemSchema = {
  name: String,
  category: String,
  unit: String, // kg, liters, pieces
  currentStock: Number,
  minStock: Number,
  maxStock: Number,
  supplier: ObjectId,
  lastOrderDate: Date,
  costPerUnit: Number,
};

// Staff
const staffSchema = {
  userId: ObjectId,
  role: String, // chef, waiter, manager
  station: String,
  shiftSchedule: [{ day: String, start: String, end: String }],
  hourlyRate: Number,
  joinDate: Date,
};

// Supplier
const supplierSchema = {
  name: String,
  contactPerson: String,
  phone: String,
  email: String,
  address: String,
  items: [{ name: String, unit: String, price: Number }],
};
```

#### Indexes for Admin Queries

```javascript
// Orders - for admin filtering
orders.index({ status: 1, createdAt: -1 });
orders.index({ deliveryType: 1, status: 1 });
orders.index({ createdAt: 1 }); // for date range queries

// Products - for admin management
products.index({ category: 1, isAvailable: 1 });
products.index({ isFeatured: 1 });
```

---

## 4. Implementation Phases

### Phase 1: Foundation (Priority: Critical)

**Duration**: 2-3 days

1. **Admin Authentication & Authorization**
   - Implement `requireAdmin` middleware
   - Protect admin routes
   - Admin login flow

2. **Admin Dashboard APIs**
   - `GET /api/v1/admin/stats` - Dashboard statistics
   - `GET /api/v1/admin/orders/summary` - Recent orders summary

3. **Admin Dashboard UI**
   - Replace localStorage with real API data
   - Implement stat cards with live data
   - Recent orders list

4. **Order Management (Read)**
   - `GET /api/v1/admin/orders` - List orders with pagination/filters
   - Order list UI with filters

### Phase 2: Order & Menu Management (Priority: High)

**Duration**: 4-5 days

1. **Order Status Management**
   - `PATCH /api/v1/admin/orders/:id/status` - Update status
   - Order detail view
   - Status change workflow

2. **Product CRUD APIs**
   - Full CRUD for products
   - Category management
   - Image upload handling

3. **Menu Management UI**
   - Product list with search/filter
   - Product form (create/edit)
   - Category manager
   - Availability toggle

4. **Reservation Management**
   - `GET /api/v1/admin/reservations` - List reservations
   - `PATCH /api/v1/admin/reservations/:id` - Update status
   - Reservation calendar view

### Phase 3: Kitchen & Real-time (Priority: High)

**Duration**: 3-4 days

1. **Kitchen Display System**
   - Real-time order queue
   - Station management
   - Order ticket UI

2. **Real-time Updates**
   - WebSocket setup for new orders
   - Order status change notifications
   - Kitchen queue auto-refresh

### Phase 4: Analytics & Customers (Priority: Medium)

**Duration**: 3-4 days

1. **Customer Management**
   - Customer list with segments
   - Customer profile with order history
   - Basic marketing actions

2. **Analytics Dashboard**
   - Sales charts (daily/weekly/monthly)
   - Top items report
   - Performance metrics

### Phase 5: Advanced Features (Priority: Low)

**Duration**: 4-5 days

1. **Inventory Management**
   - Stock tracking
   - Low stock alerts
   - Supplier management

2. **Staff Management**
   - Staff directory
   - Basic scheduling
   - Attendance tracking

3. **Settings**
   - Restaurant profile
   - Payment configuration
   - System preferences

---

## 5. Technical Specifications

### 5.1 API Response Format

```javascript
// Success response
{
  "success": true,
  "data": { /* payload */ },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100
  }
}

// Error response
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [/* validation errors */]
  }
}
```

### 5.2 Validation Schemas (Example)

```javascript
// Product creation validation
{
  name: { type: 'string', required: true, trim: true, max: 100 },
  price: { type: 'number', required: true, min: 0 },
  description: { type: 'string', required: true, max: 500 },
  category: { type: 'string', required: true, enum: ['Starters', 'Main Course', 'Beverages', 'Desserts', 'Drinks'] },
  isVeg: { type: 'boolean', default: false },
  isSpicy: { type: 'boolean', default: false },
  isAvailable: { type: 'boolean', default: true },
  image: { type: 'string', required: true },
  images: { type: 'array', items: { type: 'string' } }
}
```

### 5.3 Frontend API Service Layer

```javascript
// client/src/admin/services/adminApi.js
export const adminApi = {
  // Dashboard
  getDashboardStats: () => axios.get("/api/v1/admin/stats"),

  // Orders
  getOrders: (params) => axios.get("/api/v1/admin/orders", { params }),
  updateOrderStatus: (id, status) =>
    axios.patch(`/api/v1/admin/orders/${id}/status`, { status }),

  // Products
  getProducts: (params) => axios.get("/api/v1/admin/products", { params }),
  createProduct: (data) => axios.post("/api/v1/admin/products", data),
  updateProduct: (id, data) =>
    axios.patch(`/api/v1/admin/products/${id}`, data),
  deleteProduct: (id) => axios.delete(`/api/v1/admin/products/${id}`),

  // Reservations
  getReservations: (params) =>
    axios.get("/api/v1/admin/reservations", { params }),
  updateReservation: (id, data) =>
    axios.patch(`/api/v1/admin/reservations/${id}`, data),
};
```

---

## 6. Security Considerations

1. **Authentication**: All admin endpoints require valid JWT token
2. **Authorization**: Admin role verification on all admin routes
3. **Input Validation**: Strict validation on all write operations
4. **Rate Limiting**: Stricter limits on admin endpoints
5. **Audit Logging**: Log all admin actions for accountability
6. **Sensitive Data**: Never expose passwords, tokens, or PII unnecessarily

---

## 7. Testing Strategy

### Unit Tests

- API endpoint validation
- Service layer business logic
- Input validation schemas

### Integration Tests

- Order workflow (create → prepare → deliver)
- Product CRUD operations
- Authentication and authorization

### E2E Tests

- Admin login flow
- Complete order management workflow
- Menu management workflow

---

## 8. Deployment Considerations

1. **Environment Variables**:
   - `ADMIN_JWT_SECRET` - Separate secret for admin tokens
   - `UPLOAD_PATH` - Path for product images
   - `MAX_FILE_SIZE` - Image upload limit

2. **File Storage**:
   - Local storage for development
   - Cloud storage (S3/Cloudinary) for production

3. **CORS**:
   - Restrict admin endpoints to specific origins
   - Separate CORS config for admin panel

---

## 9. Success Metrics

| Metric                       | Target        |
| ---------------------------- | ------------- |
| Admin page load time         | < 2 seconds   |
| Order status update latency  | < 1 second    |
| Real-time notification delay | < 500ms       |
| API uptime                   | 99.9%         |
| Mobile responsiveness        | 100% of views |

---

## 10. Future Enhancements

1. **Multi-branch Support**: Manage multiple restaurant locations
2. **Advanced Analytics**: AI-powered insights and predictions
3. **Mobile Admin App**: React Native admin application
4. **Push Notifications**: Mobile push for urgent orders
5. **Integration Hub**: Connect with delivery partners (UberEats, DoorDash)
6. **Loyalty Program**: Customer rewards and points system
7. **Automated Reporting**: Scheduled email reports
8. **Role-based Permissions**: Granular access control for different staff roles
