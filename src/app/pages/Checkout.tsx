import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { MapPin, Truck, CreditCard, CheckCircle, ChevronLeft, Plus } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { formatPrice } from "../data/mockData";

const steps = [
  { id: 1, label: "آدرس", icon: MapPin },
  { id: 2, label: "روش ارسال", icon: Truck },
  { id: 3, label: "پرداخت", icon: CreditCard },
  { id: 4, label: "تایید", icon: CheckCircle },
];

const shippingMethods = [
  { id: 1, name: "پست پیشتاز", time: "۳ تا ۵ روز کاری", price: 150000 },
  { id: 2, name: "پست سریع", time: "۱ تا ۲ روز کاری", price: 280000 },
  { id: 3, name: "ارسال فوری (پیک)", time: "همان روز", price: 450000 },
];

const paymentMethods = [
  { id: 1, name: "درگاه پرداخت آنلاین", desc: "پرداخت مستقیم از کارت بانکی" },
  { id: 2, name: "کیف پول دیجی‌مارت", desc: "موجودی: ۰ تومان" },
  { id: 3, name: "پرداخت در محل", desc: "فقط برای مناطق تهران" },
];

export default function Checkout() {
  const { cart, cartTotal, user, clearCart } = useAppContext();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(user?.addresses?.[0]?.id || 1);
  const [selectedShipping, setSelectedShipping] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState(1);
  const [orderId] = useState(`ORD-1403-${Math.floor(Math.random() * 9000 + 1000)}`);

  const shippingCost = shippingMethods.find((m) => m.id === selectedShipping)?.price || 0;
  const total = cartTotal + shippingCost;

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    if (step === 3) clearCart();
  };

  if (cart.length === 0 && step < 4) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">🛒</p>
        <h2 className="text-xl font-bold mb-2">سبد خرید خالی است</h2>
        <Link to="/products" className="text-primary hover:underline">بازگشت به فروشگاه</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">خانه</Link>
        <ChevronLeft className="w-4 h-4" />
        <Link to="/cart" className="hover:text-primary">سبد خرید</Link>
        <ChevronLeft className="w-4 h-4" />
        <span>ثبت سفارش</span>
      </div>

      {/* Steps */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute top-5 start-0 end-0 h-0.5 bg-border -z-0" />
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.id} className="flex flex-col items-center gap-2 z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  step > s.id
                    ? "bg-green-500 border-green-500 text-white"
                    : step === s.id
                    ? "bg-primary border-primary text-white"
                    : "bg-card border-border text-muted-foreground"
                }`}
              >
                {step > s.id ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${step === s.id ? "text-primary" : "text-muted-foreground"}`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Area */}
        <div className="md:col-span-2">
          {/* Step 1: Address */}
          {step === 1 && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                انتخاب آدرس تحویل
              </h2>
              {user ? (
                <div className="space-y-3">
                  {user.addresses.map((addr) => (
                    <label key={addr.id} className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedAddress === addr.id ? "border-primary bg-secondary" : "border-border hover:border-primary/30"
                    }`}>
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddress === addr.id}
                        onChange={() => setSelectedAddress(addr.id)}
                        className="mt-0.5 accent-primary"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm">{addr.title}</span>
                          {addr.isDefault && (
                            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">پیش‌فرض</span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{addr.province}، {addr.city}، {addr.address}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">کد پستی: {addr.postalCode}</p>
                      </div>
                    </label>
                  ))}
                  <button className="flex items-center gap-2 text-primary text-sm hover:underline mt-2">
                    <Plus className="w-4 h-4" />
                    افزودن آدرس جدید
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">برای ادامه لطفاً وارد حساب کاربری شوید یا آدرس را وارد کنید:</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">استان</label>
                      <input type="text" defaultValue="تهران" className="w-full bg-muted rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">شهر</label>
                      <input type="text" defaultValue="تهران" className="w-full bg-muted rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">آدرس کامل</label>
                    <textarea rows={3} className="w-full bg-muted rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" placeholder="خیابان، کوچه، پلاک..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">کد پستی</label>
                    <input type="text" className="w-full bg-muted rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Shipping */}
          {step === 2 && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary" />
                روش ارسال
              </h2>
              <div className="space-y-3">
                {shippingMethods.map((method) => (
                  <label key={method.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedShipping === method.id ? "border-primary bg-secondary" : "border-border hover:border-primary/30"
                  }`}>
                    <input
                      type="radio"
                      name="shipping"
                      checked={selectedShipping === method.id}
                      onChange={() => setSelectedShipping(method.id)}
                      className="accent-primary"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{method.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{method.time}</p>
                    </div>
                    <span className="font-bold text-sm text-primary">{formatPrice(method.price)}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                روش پرداخت
              </h2>
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <label key={method.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedPayment === method.id ? "border-primary bg-secondary" : "border-border hover:border-primary/30"
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={selectedPayment === method.id}
                      onChange={() => setSelectedPayment(method.id)}
                      className="accent-primary"
                    />
                    <div>
                      <p className="font-semibold text-sm">{method.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-amber-700">
                🔒 اطلاعات پرداخت شما با رمزگذاری SSL محافظت می‌شود.
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <div className="bg-card rounded-2xl border border-border p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2 text-green-600">سفارش با موفقیت ثبت شد!</h2>
              <p className="text-muted-foreground mb-1">کد پیگیری سفارش شما:</p>
              <p className="text-2xl font-bold font-mono text-primary mb-4">{orderId}</p>
              <p className="text-sm text-muted-foreground mb-6">
                اطلاعات سفارش به ایمیل و شماره موبایل شما ارسال شد.
                زمان تحویل: {shippingMethods.find((m) => m.id === selectedShipping)?.time}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/dashboard" className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors">
                  مشاهده سفارشات
                </Link>
                <Link to="/" className="border border-border px-6 py-3 rounded-xl font-semibold hover:bg-muted transition-colors">
                  بازگشت به خانه
                </Link>
              </div>
            </div>
          )}

          {step < 4 && (
            <div className="flex gap-3 mt-4">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-5 py-3 rounded-xl border border-border font-medium hover:bg-muted transition-colors"
                >
                  مرحله قبل
                </button>
              )}
              <button
                onClick={handleNext}
                className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
              >
                {step === 3 ? "ثبت سفارش" : "مرحله بعد"}
              </button>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        {step < 4 && (
          <div className="bg-card rounded-2xl border border-border p-5 h-fit space-y-3">
            <h3 className="font-bold">خلاصه سفارش</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-2 items-center">
                  <img src={item.product.image} alt="" className="w-10 h-10 object-cover rounded-lg bg-muted" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs line-clamp-1">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">×{item.quantity}</p>
                  </div>
                  <p className="text-xs font-medium flex-shrink-0">{formatPrice(item.product.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">جمع کالاها</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              {step >= 2 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">هزینه ارسال</span>
                  <span>{formatPrice(shippingCost)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold pt-1 border-t border-border">
                <span>جمع کل</span>
                <span className="text-primary">{formatPrice(step >= 2 ? total : cartTotal)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
