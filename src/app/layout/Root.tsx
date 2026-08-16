import { useState, useRef, useEffect } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router";
import {
  ShoppingCart,
  Heart,
  User,
  Search,
  Menu,
  X,
  ChevronDown,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Twitter,
  Youtube,
  Package,
  LayoutDashboard,
  LogOut,
  LogIn,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";

const navLinks = [
  { label: "خانه", path: "/" },
  { label: "محصولات", path: "/products" },
  { label: "درباره ما", path: "/about" },
  { label: "تماس با ما", path: "/contact" },
  { label: "سوالات متداول", path: "/faq" },
];

export default function Root() {
  const { cartCount, wishlist, user, logout } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-background" style={{ fontFamily: "'Vazirmatn', sans-serif" }}>
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              ۰۲۱-۴۲۵۵۱۰۰۰
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              شنبه تا پنج‌شنبه ۸ تا ۲۰
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              ارسال رایگان برای خریدهای بالای ۵۰۰,۰۰۰ تومان
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-primary hidden sm:block">دیجی‌مارت</span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در بین هزاران محصول..."
                className="w-full bg-muted rounded-xl py-2.5 pe-4 ps-11 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
              <button
                type="submit"
                className="absolute start-2 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground hover:text-primary transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Icons */}
          <div className="flex items-center gap-1">
            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -end-0.5 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -end-0.5 w-4 h-4 bg-accent text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User */}
            <div ref={userMenuRef} className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors"
              >
                {user ? (
                  <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                ) : (
                  <User className="w-5 h-5" />
                )}
                <ChevronDown className="w-3.5 h-3.5 hidden sm:block" />
              </button>
              {userMenuOpen && (
                <div className="absolute start-0 top-full mt-2 w-52 bg-card rounded-xl shadow-lg border border-border py-2 z-50">
                  {user ? (
                    <>
                      <div className="px-4 py-2 border-b border-border mb-1">
                        <p className="font-semibold text-sm">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                      <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors">
                        <LayoutDashboard className="w-4 h-4" />
                        داشبورد
                      </Link>
                      <Link to="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors">
                        <User className="w-4 h-4" />
                        پروفایل
                      </Link>
                      <Link to="/wishlist" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors">
                        <Heart className="w-4 h-4" />
                        علاقه‌مندی‌ها
                      </Link>
                      <div className="border-t border-border mt-1 pt-1">
                        <button
                          onClick={() => { logout(); setUserMenuOpen(false); }}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-start"
                        >
                          <LogOut className="w-4 h-4" />
                          خروج از حساب
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <Link to="/auth" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors">
                        <LogIn className="w-4 h-4" />
                        ورود / ثبت‌نام
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors md:hidden"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav className="hidden md:block border-t border-border">
          <div className="max-w-7xl mx-auto px-4">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`flex items-center gap-1 px-4 py-3 text-sm font-medium transition-colors hover:text-primary border-b-2 border-transparent hover:border-primary ${
                      location.pathname === link.path ? "text-primary border-primary" : "text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-card">
            <ul className="px-4 py-2 space-y-1">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === link.path
                        ? "bg-secondary text-primary"
                        : "hover:bg-muted"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {user ? (
                <>
                  <li>
                    <Link to="/dashboard" className="block px-3 py-2.5 rounded-lg text-sm hover:bg-muted">داشبورد</Link>
                  </li>
                  <li>
                    <button onClick={logout} className="block w-full text-start px-3 py-2.5 rounded-lg text-sm text-red-500 hover:bg-red-50">
                      خروج از حساب
                    </button>
                  </li>
                </>
              ) : (
                <li>
                  <Link to="/auth" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-secondary">
                    ورود / ثبت‌نام
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background mt-12">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-primary">دیجی‌مارت</span>
              </div>
              <p className="text-sm opacity-70 leading-6">
                بهترین تجربه خرید آنلاین با ضمانت اصالت کالا، ارسال سریع و پشتیبانی ۲۴ ساعته.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold mb-4">خدمات مشتریان</h4>
              <ul className="space-y-2 text-sm opacity-70">
                {["پیگیری سفارش", "بازگشت کالا", "ضمانت اصالت", "راهنمای خرید", "سوالات متداول"].map((item) => (
                  <li key={item}>
                    <Link to="/faq" className="hover:opacity-100 hover:text-primary transition-colors">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">دسترسی سریع</h4>
              <ul className="space-y-2 text-sm opacity-70">
                {[
                  { label: "موبایل و تبلت", path: "/products?category=موبایل" },
                  { label: "لپ‌تاپ", path: "/products?category=لپ‌تاپ" },
                  { label: "پوشاک", path: "/products?category=پوشاک" },
                  { label: "خانه و آشپزخانه", path: "/products?category=خانه" },
                  { label: "لوازم جانبی", path: "/products?category=لوازم جانبی" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link to={item.path} className="hover:opacity-100 hover:text-primary transition-colors">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">تماس با ما</h4>
              <ul className="space-y-3 text-sm opacity-70">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  ۰۲۱-۴۲۵۵۱۰۰۰
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  تهران، خیابان ولیعصر، برج دیجی‌مارت
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 flex-shrink-0" />
                  شنبه تا پنج‌شنبه ۸ تا ۲۰
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-50">
            <p>© ۱۴۰۳ دیجی‌مارت. تمام حقوق محفوظ است.</p>
            <div className="flex items-center gap-4">
              <Link to="/about" className="hover:opacity-100 transition-opacity">درباره ما</Link>
              <Link to="/faq" className="hover:opacity-100 transition-opacity">قوانین و مقررات</Link>
              <Link to="/contact" className="hover:opacity-100 transition-opacity">حریم خصوصی</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
