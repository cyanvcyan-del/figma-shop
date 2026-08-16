import { Link } from "react-router";
import { Package, Heart, ShoppingCart, User, ArrowLeft, TrendingUp, ChevronLeft } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { products, mockOrders, formatPrice } from "../data/mockData";
import ProductCard from "../components/ProductCard";

export default function Dashboard() {
  const { user, wishlist, cartCount } = useAppContext();

  if (!user) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">🔐</p>
        <h2 className="text-xl font-bold mb-2">ابتدا وارد شوید</h2>
        <Link to="/auth" className="bg-primary text-white px-6 py-3 rounded-xl inline-block hover:bg-primary/90">ورود به حساب</Link>
      </div>
    );
  }

  const recentProducts = products.slice(0, 4);
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id)).slice(0, 2);

  const stats = [
    { label: "سفارشات", value: mockOrders.length, icon: Package, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "علاقه‌مندی‌ها", value: wishlist.length, icon: Heart, color: "text-red-500", bg: "bg-red-50" },
    { label: "اقلام سبد", value: cartCount, icon: ShoppingCart, color: "text-teal-600", bg: "bg-teal-50" },
    { label: "مجموع خرید", value: formatPrice(mockOrders.reduce((s, o) => s + o.total, 0)), icon: TrendingUp, color: "text-amber-500", bg: "bg-amber-50" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">خانه</Link>
        <ChevronLeft className="w-4 h-4" />
        <span>داشبورد</span>
      </div>

      {/* Welcome */}
      <div className="bg-gradient-to-br from-primary to-teal-700 rounded-2xl p-6 mb-6 flex items-center gap-4">
        <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover border-2 border-white/30" />
        <div className="text-white">
          <p className="text-white/70 text-sm">خوش آمدید،</p>
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-white/70 text-sm mt-0.5">{user.email}</p>
        </div>
        <Link to="/profile" className="me-auto flex items-center gap-1 text-white/80 text-sm hover:text-white transition-colors">
          <User className="w-4 h-4" />
          ویرایش پروفایل
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
              <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="font-bold text-sm mt-0.5">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="md:col-span-2">
          <div className="bg-card rounded-2xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">سفارشات اخیر</h3>
              <Link to="/dashboard" className="text-sm text-primary hover:underline flex items-center gap-1">
                همه سفارشات
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-3">
              {mockOrders.map((order) => (
                <div key={order.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Package className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-muted-foreground">{order.id}</p>
                    <p className="text-sm font-medium line-clamp-1">{order.product}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>
                  <div className="text-end flex-shrink-0">
                    <p className={`text-xs font-medium ${order.statusColor}`}>{order.status}</p>
                    <p className="text-sm font-bold text-red-600 mt-0.5">{formatPrice(order.total)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links + Wishlist Preview */}
        <div className="space-y-4">
          {/* Quick Links */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-bold mb-3">دسترسی سریع</h3>
            <div className="space-y-1">
              {[
                { label: "پروفایل کاربری", path: "/profile", icon: User },
                { label: "علاقه‌مندی‌ها", path: "/wishlist", icon: Heart },
                { label: "سبد خرید", path: "/cart", icon: ShoppingCart },
                { label: "ادامه خرید", path: "/products", icon: Package },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted transition-colors"
                  >
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-sm">{item.label}</span>
                    <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground me-auto" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Wishlist Preview */}
          {wishlistedProducts.length > 0 && (
            <div className="bg-card rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm">علاقه‌مندی‌ها</h3>
                <Link to="/wishlist" className="text-xs text-primary hover:underline">مشاهده همه</Link>
              </div>
              <div className="space-y-2">
                {wishlistedProducts.map((p) => (
                  <Link key={p.id} to={`/products/${p.id}`} className="flex gap-2 items-center hover:bg-muted p-1.5 rounded-lg transition-colors">
                    <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-muted" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium line-clamp-1">{p.name}</p>
                      <p className="text-xs text-red-600 font-medium">{formatPrice(p.price)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recently Viewed */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">محصولات اخیراً مشاهده‌شده</h3>
          <Link to="/products" className="text-sm text-primary hover:underline flex items-center gap-1">
            مشاهده همه
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {recentProducts.map((p) => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>
      </div>
    </div>
  );
}
