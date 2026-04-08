import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag, Star } from "lucide-react";
import { toast } from "react-hot-toast";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { productsData } from "../data/products";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productsData.find((item) => String(item.id) === String(id));
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const images = product?.images?.length ? product.images : [product?.image];

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return productsData
      .filter(
        (item) => item.category === product.category && item.id !== product.id,
      )
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-stone-100">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 pt-28 pb-20 text-center">
          <h1 className="text-3xl font-bold text-stone-900">
            Product not found
          </h1>
          <button
            onClick={() => navigate("/menu")}
            className="mt-6 rounded-xl bg-red-600 text-white px-6 py-3 font-semibold hover:bg-red-700"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  const addToCart = () => {
    const user = localStorage.getItem("user");
    if (!user) {
      toast.error("Please sign in to add items");
      navigate("/login");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingIndex = cart.findIndex(
      (item) => item.productId === product.id,
    );

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: `cart_${Date.now()}`,
        productId: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 via-white to-stone-100">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 pt-24 pb-16">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:border-red-300 hover:text-red-600"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <section className="mt-5 grid lg:grid-cols-2 gap-8">
          <div>
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="h-[420px] w-full object-cover"
              />
            </div>
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {images.map((img, index) => (
                <button
                  key={img}
                  onClick={() => setSelectedImage(index)}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 ${
                    selectedImage === index
                      ? "border-red-500"
                      : "border-stone-200"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name}-${index}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.22em] text-red-600 font-semibold">
                {product.category}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold text-stone-900">
                {product.name}
              </h1>
              <p className="mt-3 text-stone-600">
                {product.longDescription || product.description}
              </p>

              <div className="mt-4 flex items-center gap-5 text-sm text-stone-600">
                <span className="inline-flex items-center gap-1">
                  <Star size={14} className="text-amber-500" />{" "}
                  {product.rating || 4.6}
                </span>
                <span>{product.preparationTime || "15-20 mins"}</span>
                <span>{product.servingSize || "1 serving"}</span>
              </div>

              <div className="mt-5 flex items-end gap-3">
                <span className="text-3xl font-black text-stone-900">
                  ₹{product.price}
                </span>
                {product.originalPrice ? (
                  <span className="text-stone-400 line-through">
                    ₹{product.originalPrice}
                  </span>
                ) : null}
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="h-10 w-10 rounded-xl border border-stone-300 bg-stone-50 font-bold"
                >
                  -
                </button>
                <span className="w-8 text-center font-semibold">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="h-10 w-10 rounded-xl border border-stone-300 bg-stone-50 font-bold"
                >
                  +
                </button>
              </div>

              <button
                onClick={addToCart}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 py-3 font-semibold text-white hover:bg-red-700"
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>
            </div>
          </motion.div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-stone-900">
              More In {product.category}
            </h2>
            <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(`/product/${item.id}`)}
                  className="text-left overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm hover:shadow-md"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-36 w-full object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold text-stone-900">{item.name}</p>
                    <p className="text-sm text-stone-500 mt-1">₹{item.price}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;
