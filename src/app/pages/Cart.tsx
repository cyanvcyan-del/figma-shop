import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Trash2, Plus, Minus, Tag, ArrowLeft, ShoppingBag, Truck, ChevronLeft } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { formatPrice } from "../data/mockData";

const SHIPPING_COST = 150000;
const FREE_SHIPPING_THRESHOLD = 500000;

export default function Cart() {
  const { cart, removeFromCart, updateCartQuantity, cartTotal } = useAppContext();
  const navigate = useNavigate();
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountError, setDiscountError] = useState("");

  const shipping = cartTotal >= FREE_SHIPPING_THRESHOLD || cartTotal === 0 ? 0 : SHIPPING_COST;
  const discount = discountApplied ? Math.round(cartTotal * 0.1) : 0;
  const total = cartTotal + shipping - discount;

  const applyDiscount = () => {
    if (discountCode.toUpperCase() === "DIGIMART10") {
      setDiscountApplied(true);
      setDiscountError("");
    } else {
      setDiscountError("کد تخفیف نامعتبر است");
      setDiscountApplied(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-20 h-20 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">سبد خرید خالی است</h2>
        <p className="text-muted-foreground mb-6">محصولات مورد نظر خود را به سبد خرید اضافه کنید</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          ادامه خرید
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Link to="/" className="text-muted-foreground hover:text-primary text-sm">خانه</Link>
        <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-medium">سبد خرید</span>
      </div>

      <h1 className="text-2xl font-bold mb-6">
        سبد خرید
        <span className="text-base font-normal text-muted-foreground me-2">({cart.length} کالا)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3">
          {cart.map((item) => (
            <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
              className="bg-card rounded-xl border border-border p-4 flex gap-4"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg flex-shrink-0 bg-muted"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{item.product.brand}</p>
                    <Link to={`/products/${item.product.id}`} className="text-sm font-medium hover:text-primary line-clamp-2">
                      {item.product.name}
                    </Link>
                    {(item.selectedColor || item.selectedSize) && (
                      <div className="flex gap-2 mt-1">
                        {item.selectedColor && (
                          <span className="text-xs bg-muted px-2 py-0.5 rounded-md">{item.selectedColor}</span>
                        )}
                        {item.selectedSize && (
                          <span className="text-xs bg-muted px-2 py-0.5 rounded-md">سایز {item.selectedSize}</span>
                        )}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-muted-foreground hover:text-red-500 transition-colors flex-shrink-0 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3">
                  {/* Quantity */}
                  <div className="flex items-center gap-1 border border-border rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="text-end">
                    {item.product.originalPrice > item.product.price && (
                      <p className="text-xs text-muted-foreground line-through">{formatPrice(item.product.originalPrice)}</p>
                    )}
                    <p className="font-bold text-red-600">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Link
            to="/products"
            className="flex items-center gap-2 text-primary text-sm hover:underline mt-2"
          >
            <ArrowLeft className="w-4 h-4" />
            ادامه خرید
          </Link>
        </div>

        {/* Order Summary */}
        <div className="space-y-4">
          {/* Discount Code */}
          <div className="bg-card rounded-xl border border-border p-4">
            <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
              <Tag className="w-4 h-4 text-primary" />
              کد تخفیف
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={discountCode}
                onChange={(e) => { setDiscountCode(e.target.value.toUpperCase()); setDiscountError(""); }}
                placeholder="DIGIMART10"
                className="flex-1 bg-muted rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 font-mono"
                disabled={discountApplied}
              />
              <button
                onClick={applyDiscount}
                disabled={discountApplied || !discountCode}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  discountApplied
                    ? "bg-green-100 text-green-600"
                    : "bg-primary text-white hover:bg-primary/90 disabled:opacity-50"
                }`}
              >
                {discountApplied ? "✓ اعمال شد" : "اعمال"}
              </button>
            </div>
            {discountError && <p className="text-red-500 text-xs mt-1">{discountError}</p>}
            {!discountApplied && (
              <p className="text-xs text-muted-foreground mt-1">کد تست: DIGIMART10 (۱۰٪ تخفیف)</p>
            )}
          </div>

          {/* Summary */}
          <div className="bg-card rounded-xl border border-border p-4 space-y-3">
            <h3 className="font-semibold">خلاصه سفارش</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">جمع کالاها</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" />
                  هزینه ارسال
                </span>
                <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                  {shipping === 0 ? "رایگان" : formatPrice(shipping)}
                </span>
              </div>
              {discountApplied && (
                <div className="flex justify-between text-green-600">
                  <span>تخفیف کد (۱۰٪)</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="border-t border-border pt-2 flex justify-between font-bold text-base">
                <span>مبلغ قابل پرداخت</span>
                <span className="text-primary">{formatPrice(total)}</span>
              </div>
            </div>

            {shipping > 0 && (
              <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded-lg">
                برای ارسال رایگان، {formatPrice(FREE_SHIPPING_THRESHOLD - cartTotal)} دیگر خرید کنید
              </p>
            )}

            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
            >
              ادامه و پرداخت
            </button>
          </div>

          {/* Trust badges */}
          <div className="bg-card rounded-xl border border-border p-4 space-y-2 text-sm text-muted-foreground">
            <p className="flex items-center gap-2"><span className="text-green-500">✓</span> ضمانت اصالت کالا</p>
            <p className="flex items-center gap-2"><span className="text-green-500">✓</span> ۷ روز ضمانت بازگشت</p>
            <p className="flex items-center gap-2"><span className="text-green-500">✓</span> پرداخت امن</p>
          </div>
        </div>
      </div>
    </div>
  );
}
