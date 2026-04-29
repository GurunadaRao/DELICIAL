// ─── AuthUser ───────────────────────────────────────────────────────────────
const authUserSchema = new Schema({
  name:             { type: String, required: true, trim: true },
  email:            { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash:     { type: String, default: null },
  role:             { type: String, enum: ['customer', 'admin'], default: 'customer' },
  authProvider:     { type: String, enum: ['local', 'google'], default: 'local' },
  phone:            { type: String, default: '' },
  city:             { type: String, default: '' },
  address:          { type: String, default: '' },
  photoURL:         { type: String, default: '' },
  refreshTokenHash: { type: String, default: null },
  isEmailVerified:  { type: Boolean, default: false },   // ← NEW
  lastLoginAt:      { type: Date, default: null },
}, { timestamps: true });

// Indexes
authUserSchema.index({ email: 1 });  // unique already, but explicit for clarity


// ─── Product ─────────────────────────────────────────────────────────────────
const productSchema = new Schema({
  name:            { type: String, required: true, unique: true, trim: true },
  price:           { type: Number, required: true, min: 0 },
  originalPrice:   { type: Number, min: 0, default: null },
  description:     { type: String, required: true, trim: true },
  longDescription: { type: String, default: '' },
  image:           { type: String, required: true },
  images:          [String],
  category:        { type: String, required: true, trim: true },
  isVeg:           { type: Boolean, default: false },
  isSpicy:         { type: Boolean, default: false },
  isChill:         { type: Boolean, default: false },
  isSweet:         { type: Boolean, default: false },
  isFeatured:      { type: Boolean, default: false },
  isAvailable:     { type: Boolean, default: true },
  preparationTime: { type: String, default: '' },
  servingSize:     { type: String, default: '' },
  calories:        { type: String, default: '' },
  spiceLevel:      { type: String, default: '' },
  allergens:       [String],
  ingredients:     [String],
  // rating/reviewCount kept for fast display, updated via Review post-save hook
  rating:          { type: Number, min: 0, max: 5, default: 0 },
  reviewCount:     { type: Number, min: 0, default: 0 },
  customization: {
    spiceLevels: [String],
    sides:  [{ name: { type: String, required: true }, price: { type: Number, required: true } }],
    extras: [{ name: { type: String, required: true }, price: { type: Number, required: true } }],
  },
}, { timestamps: true });

// Indexes
productSchema.index({ category: 1 });
productSchema.index({ isFeatured: 1 });
productSchema.index({ isAvailable: 1, category: 1 });
productSchema.index({ price: 1 });                 // ← for price-range filters
productSchema.index({ name: 'text', description: 'text' }); // ← full-text search


// ─── Review (extracted from Product) ─────────────────────────────────────────
const reviewSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  userId:    { type: Schema.Types.ObjectId, ref: 'AuthUser', required: true },
  rating:    { type: Number, required: true, min: 1, max: 5 },
  comment:   { type: String, default: '' },
  userImage: { type: String, default: '' },
}, { timestamps: true });

// Unique: one review per user per product
reviewSchema.index({ productId: 1, userId: 1 }, { unique: true });
reviewSchema.index({ productId: 1, createdAt: -1 });

// Post-save hook: keep Product.rating and reviewCount in sync
async function syncProductRating(doc) {
  const [result] = await mongoose.model('Review').aggregate([
    { $match: { productId: doc.productId } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  if (result) {
    await mongoose.model('Product').findByIdAndUpdate(doc.productId, {
      rating: Math.round(result.avg * 10) / 10,
      reviewCount: result.count,
    });
  }
}
reviewSchema.post('save', syncProductRating);
reviewSchema.post('findOneAndDelete', syncProductRating);


// ─── Cart ─────────────────────────────────────────────────────────────────────
const cartSchema = new Schema({
  userId:    { type: Schema.Types.ObjectId, ref: 'AuthUser', required: true, unique: true },
  expiresAt: { type: Date, default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) }, // ← TTL
}, { timestamps: true });

cartSchema.index({ userId: 1 });
cartSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // ← MongoDB TTL index


// ─── CartItem (extracted from Cart) ──────────────────────────────────────────
const cartItemSchema = new Schema({
  cartId:        { type: Schema.Types.ObjectId, ref: 'Cart', required: true },
  productId:     { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  name:          { type: String, required: true },         // snapshot
  image:         { type: String, default: '' },            // snapshot
  priceSnapshot: { type: Number, required: true, min: 0 }, // ← renamed for clarity
  quantity:      { type: Number, required: true, min: 1, default: 1 },
  customization: { type: Schema.Types.Mixed, default: {} },
}, { timestamps: true });

cartItemSchema.index({ cartId: 1 });
cartItemSchema.index({ cartId: 1, productId: 1 }, { unique: true }); // ← no duplicate items


// ─── Order ────────────────────────────────────────────────────────────────────
const orderSchema = new Schema({
  userId:        { type: Schema.Types.ObjectId, ref: 'AuthUser', required: true },
  totalAmount:   { type: Number, required: true, min: 0 },
  paymentMethod: { type: String, enum: ['cod', 'online'], default: 'cod' },
  paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
  status:        { type: String, enum: ['Placed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'], default: 'Placed' }, // ← NEW
  deliveryAddress: {
    name:     { type: String, default: '' },
    phone:    { type: String, default: '' },
    email:    { type: String, default: '' },
    street:   { type: String, default: '' },
    landmark: { type: String, default: '' },
    city:     { type: String, default: '' },
    pincode:  { type: String, default: '' },
    location: {
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
    },
  },
}, { timestamps: true });

orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ status: 1 });          // ← filter active orders on admin panel
orderSchema.index({ paymentStatus: 1 });


// ─── OrderItem (embedded but with productId back-ref) ────────────────────────
// These stay embedded (good for order snapshots) but now include productId
const orderItemSchema = new Schema({
  productId:     { type: Schema.Types.ObjectId, ref: 'Product' }, // ← NEW
  nameSnapshot:  { type: String, required: true },
  priceSnapshot: { type: Number, required: true, min: 0 },
  qty:           { type: Number, required: true, min: 1 },
}, { _id: false });

orderSchema.add({ orderItems: [orderItemSchema] });


// ─── Reservation ──────────────────────────────────────────────────────────────
const reservationSchema = new Schema({
  userId:   { type: Schema.Types.ObjectId, ref: 'AuthUser', required: true },
  name:     { type: String, required: true, trim: true },
  phone:    { type: String, required: true, trim: true },
  email:    { type: String, required: true, trim: true, lowercase: true },
  guests:   { type: Number, required: true, min: 1 },
  dateTime: { type: Date, required: true },  // ← merged date+time into single Date
  occasion: { type: String, default: 'Casual Dining' },
  notes:    { type: String, default: '' },
  status:   { type: String, enum: ['Confirmed', 'Cancelled'], default: 'Confirmed' },
}, { timestamps: true });

reservationSchema.index({ userId: 1, createdAt: -1 });
reservationSchema.index({ dateTime: 1, status: 1 });
// Prevent double-booking same slot (optional, adjust tolerance in app layer)
reservationSchema.index({ dateTime: 1 }, { partialFilterExpression: { status: 'Confirmed' } });


// ─── ContactSubmission ────────────────────────────────────────────────────────
// No changes needed — this is already clean
const contactSchema = new Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, required: true, trim: true, lowercase: true },
  phone:   { type: String, default: '', trim: true },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  status:  { type: String, enum: ['Open', 'In Progress', 'Resolved'], default: 'Open' },
}, { timestamps: true });

contactSchema.index({ createdAt: -1 });
contactSchema.index({ status: 1 });  // ← for admin inbox filtering