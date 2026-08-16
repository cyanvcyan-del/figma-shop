import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import {
  Star,
  Heart,
  ShoppingCart,
  Share2,
  ChevronLeft,
  Check,
  Plus,
  Minus,
  Truck,
  Shield,
  RefreshCw,
  ChevronRight,
} from "lucide-react";
import { products, formatPrice, discountPercent } from "../data/mockData";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useAppContext();

  const product = products.find((p) => p.id === Number(id));
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "specs">("desc");
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-xl font-bold mb-2">محصول یافت نشد</h2>
        <Link to="/products" className="text-primary hover:underline">بازگشت به محصولات</Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discount = discountPercent(product.price, product.originalPrice);
  const similar = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart(product, quantity, selectedColor, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    navigate("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">خانه</Link>
        <ChevronLeft className="w-4 h-4" />
        <Link to="/products" className="hover:text-primary">محصولات</Link>
        <ChevronLeft className="w-4 h-4" />
        <Link to={`/products?category=${product.category}`} className="hover:text-primary">{product.category}</Link>
        <ChevronLeft className="w-4 h-4" />
        <span className="text-foreground line-clamp-1">{product.name}</span>
      </nav>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div className="space-y-3">
          <div className="relative bg-card rounded-2xl overflow-hidden border border-border aspect-square">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {discount > 0 && (
              <span className="absolute top-4 end-4 bg-red-500 text-white font-bold text-sm px-2.5 py-1 rounded-lg">
                {discount}٪ تخفیف
              </span>
            )}
            {/* Gallery nav */}
            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImage((i) => (i - 1 + product.images.length) % product.images.length)}
                  className="absolute start-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveImage((i) => (i + 1) % product.images.length)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
          <div className="flex gap-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`w-16 h-16 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                  i === activeImage ? "border-primary" : "border-border hover:border-primary/40"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-5">
          <div>
            <p className="text-sm text-primary font-medium mb-1">{product.brand}</p>
            <h1 className="text-2xl font-bold leading-relaxed">{product.name}</h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="w-4 h-4"
                  fill={s <= Math.round(product.rating) ? "#F59E0B" : "none"}
                  stroke={s <= Math.round(product.rating) ? "#F59E0B" : "#D1D5DB"}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount} نظر)</span>
            <span className={`text-sm font-medium ${product.inStock ? "text-green-600" : "text-red-500"}`}>
              {product.inStock ? "✓ موجود در انبار" : "✗ ناموجود"}
            </span>
          </div>

          {/* Price */}
          <div className="bg-muted/50 rounded-xl p-4">
            {discount > 0 && (
              <p className="text-muted-foreground text-sm line-through">{formatPrice(product.originalPrice)}</p>
            )}
            <p className="text-3xl font-bold text-red-600">{formatPrice(product.price)}</p>
            {discount > 0 && (
              <p className="text-sm text-green-600 font-medium mt-1">
                شما {formatPrice(product.originalPrice - product.price)} صرفه‌جویی کردید!
              </p>
            )}
          </div>

          {/* Color selector */}
          {product.colors && (
            <div>
              <p className="text-sm font-semibold mb-2">رنگ: <span className="text-primary font-medium">{selectedColor}</span></p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 rounded-lg text-sm border-2 transition-all ${
                      selectedColor === color
                        ? "border-primary bg-secondary text-primary font-medium"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size selector */}
          {product.sizes && (
            <div>
              <p className="text-sm font-semibold mb-2">سایز:</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-10 rounded-lg text-sm border-2 transition-all font-medium ${
                      selectedSize === size
                        ? "border-primary bg-secondary text-primary"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <p className="text-sm font-semibold">تعداد:</p>
            <div className="flex items-center gap-2 border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-1 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors ${
                addedToCart
                  ? "bg-green-500 text-white"
                  : product.inStock
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              {addedToCart ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
              {addedToCart ? "به سبد اضافه شد!" : product.inStock ? "افزودن به سبد خرید" : "ناموجود"}
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                inWishlist ? "border-red-500 bg-red-50 text-red-500" : "border-border hover:border-red-300"
              }`}
            >
              <Heart className="w-5 h-5" fill={inWishlist ? "currentColor" : "none"} />
            </button>
            <button className="w-12 h-12 rounded-xl border border-border flex items-center justify-center hover:bg-muted transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {product.inStock && (
            <button
              onClick={handleBuyNow}
              className="w-full py-3 rounded-xl font-semibold border-2 border-primary text-primary hover:bg-secondary transition-colors"
            >
              خرید فوری
            </button>
          )}

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { icon: <Truck className="w-4 h-4" />, text: "ارسال رایگان" },
              { icon: <Shield className="w-4 h-4" />, text: "ضمانت اصالت" },
              { icon: <RefreshCw className="w-4 h-4" />, text: "۷ روز مرجوعی" },
            ].map((g) => (
              <div key={g.text} className="flex flex-col items-center gap-1 text-center bg-muted/50 rounded-xl p-3">
                <span className="text-primary">{g.icon}</span>
                <span className="text-xs font-medium">{g.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10">
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab("desc")}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "desc" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            توضیحات محصول
          </button>
          <button
            onClick={() => setActiveTab("specs")}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "specs" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            مشخصات فنی
          </button>
        </div>

        <div className="mt-6 bg-card rounded-xl border border-border p-6">
          {activeTab === "desc" ? (
            <p className="text-sm leading-8 text-foreground">{product.description}</p>
          ) : (
            <div className="divide-y divide-border">
              {product.specifications.map((spec) => (
                <div key={spec.key} className="flex items-center py-3">
                  <span className="w-40 text-sm text-muted-foreground flex-shrink-0">{spec.key}</span>
                  <span className="text-sm font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Similar Products */}
      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-5">محصولات مشابه</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
