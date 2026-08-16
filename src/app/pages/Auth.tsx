import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Eye, EyeOff, Lock, Mail, User, Phone, Package } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function Auth() {
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { login, register } = useAppContext();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    await new Promise((r) => setTimeout(r, 800));

    if (mode === "login") {
      const ok = login(form.email, form.password);
      if (ok) {
        navigate(-1);
      } else {
        setError("ایمیل یا رمز عبور اشتباه است");
      }
    } else if (mode === "register") {
      if (form.password !== form.confirmPassword) {
        setError("رمز عبور و تکرار آن یکسان نیستند");
        setLoading(false);
        return;
      }
      if (form.password.length < 6) {
        setError("رمز عبور باید حداقل ۶ کاراکتر باشد");
        setLoading(false);
        return;
      }
      const ok = register(form.name, form.email, form.phone, form.password);
      if (ok) {
        navigate(-1);
      } else {
        setError("خطا در ثبت‌نام. اطلاعات را بررسی کنید");
      }
    } else {
      setSuccess("لینک بازیابی رمز عبور به ایمیل شما ارسال شد");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold">دیجی‌مارت</h1>
          <p className="text-muted-foreground text-sm mt-1">خرید آنلاین راحت و مطمئن</p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
          {/* Tabs */}
          {mode !== "forgot" && (
            <div className="flex bg-muted rounded-xl p-1 mb-6">
              <button
                onClick={() => { setMode("login"); setError(""); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  mode === "login" ? "bg-card shadow-sm text-primary" : "text-muted-foreground"
                }`}
              >
                ورود
              </button>
              <button
                onClick={() => { setMode("register"); setError(""); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  mode === "register" ? "bg-card shadow-sm text-primary" : "text-muted-foreground"
                }`}
              >
                ثبت‌نام
              </button>
            </div>
          )}

          {mode === "forgot" && (
            <div className="mb-6">
              <h2 className="text-lg font-bold">بازیابی رمز عبور</h2>
              <p className="text-sm text-muted-foreground mt-1">ایمیل خود را وارد کنید تا لینک بازیابی برایتان ارسال شود</p>
            </div>
          )}

          {success ? (
            <div className="text-center py-4">
              <p className="text-4xl mb-3">✉️</p>
              <p className="font-medium text-green-600">{success}</p>
              <button
                onClick={() => { setMode("login"); setSuccess(""); }}
                className="mt-4 text-primary text-sm hover:underline"
              >
                بازگشت به ورود
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <div>
                  <label className="block text-sm font-medium mb-1.5">نام و نام خانوادگی</label>
                  <div className="relative">
                    <User className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      required
                      placeholder="علی محمدی"
                      className="w-full bg-muted rounded-xl py-2.5 pe-4 ps-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-1.5">ایمیل</label>
                <div className="relative">
                  <Mail className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    required
                    placeholder="example@email.com"
                    className="w-full bg-muted rounded-xl py-2.5 pe-4 ps-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 text-start"
                    dir="ltr"
                  />
                </div>
              </div>

              {mode === "register" && (
                <div>
                  <label className="block text-sm font-medium mb-1.5">شماره موبایل</label>
                  <div className="relative">
                    <Phone className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      required
                      placeholder="09121234567"
                      className="w-full bg-muted rounded-xl py-2.5 pe-4 ps-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                </div>
              )}

              {mode !== "forgot" && (
                <div>
                  <label className="block text-sm font-medium mb-1.5">رمز عبور</label>
                  <div className="relative">
                    <Lock className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={update("password")}
                      required
                      placeholder="حداقل ۶ کاراکتر"
                      className="w-full bg-muted rounded-xl py-2.5 pe-10 ps-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {mode === "register" && (
                <div>
                  <label className="block text-sm font-medium mb-1.5">تکرار رمز عبور</label>
                  <div className="relative">
                    <Lock className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={form.confirmPassword}
                      onChange={update("confirmPassword")}
                      required
                      placeholder="رمز عبور را تکرار کنید"
                      className="w-full bg-muted rounded-xl py-2.5 pe-4 ps-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-100 text-red-600 text-sm p-3 rounded-xl">
                  {error}
                </div>
              )}

              {mode === "login" && (
                <div className="text-start">
                  <button
                    type="button"
                    onClick={() => { setMode("forgot"); setError(""); }}
                    className="text-sm text-primary hover:underline"
                  >
                    فراموشی رمز عبور؟
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : mode === "login" ? "ورود به حساب" : mode === "register" ? "ایجاد حساب" : "ارسال لینک بازیابی"}
              </button>

              {mode === "login" && (
                <div className="bg-muted/50 rounded-xl p-3 text-xs text-muted-foreground text-center">
                  برای تست: هر ایمیل + رمز عبور بالای ۴ کاراکتر کار می‌کند
                </div>
              )}

              {mode === "forgot" && (
                <button
                  type="button"
                  onClick={() => { setMode("login"); setError(""); }}
                  className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  بازگشت به ورود
                </button>
              )}
            </form>
          )}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          با ورود یا ثبت‌نام، <Link to="/faq" className="text-primary hover:underline">قوانین و مقررات</Link> دیجی‌مارت را می‌پذیرید.
        </p>
      </div>
    </div>
  );
}
