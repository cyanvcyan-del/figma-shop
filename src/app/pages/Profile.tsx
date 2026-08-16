import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Camera, Edit2, MapPin, Plus, Save, X, ChevronLeft, Trash2 } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function Profile() {
  const { user, updateUser, logout } = useAppContext();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [saved, setSaved] = useState(false);

  if (!user) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">🔐</p>
        <h2 className="text-xl font-bold mb-2">ابتدا وارد شوید</h2>
        <Link to="/auth" className="bg-primary text-white px-6 py-3 rounded-xl inline-block hover:bg-primary/90">ورود به حساب</Link>
      </div>
    );
  }

  const handleSave = () => {
    updateUser(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">خانه</Link>
        <ChevronLeft className="w-4 h-4" />
        <span>پروفایل</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="space-y-4">
          {/* Avatar */}
          <div className="bg-card rounded-2xl border border-border p-6 text-center">
            <div className="relative w-24 h-24 mx-auto mb-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover"
              />
              <button className="absolute bottom-0 end-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white shadow">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <h2 className="font-bold text-lg">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>

          {/* Quick links */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            {[
              { label: "داشبورد", path: "/dashboard" },
              { label: "سفارشات من", path: "/dashboard" },
              { label: "علاقه‌مندی‌ها", path: "/wishlist" },
              { label: "سبد خرید", path: "/cart" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="flex items-center justify-between px-4 py-3 text-sm hover:bg-muted border-b border-border last:border-0 transition-colors"
              >
                <span>{item.label}</span>
                <ChevronLeft className="w-4 h-4 text-muted-foreground" />
              </Link>
            ))}
            <button
              onClick={() => { logout(); navigate("/"); }}
              className="flex items-center justify-between px-4 py-3 text-sm text-red-500 hover:bg-red-50 w-full transition-colors"
            >
              <span>خروج از حساب</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Profile Info */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg">اطلاعات شخصی</h3>
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-2 text-sm text-primary hover:bg-secondary px-3 py-1.5 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  ویرایش
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => { setEditing(false); setForm({ name: user.name, email: user.email, phone: user.phone }); }}
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:bg-muted px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                    انصراف
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-1 text-sm bg-primary text-white px-3 py-1.5 rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    ذخیره
                  </button>
                </div>
              )}
            </div>

            {saved && (
              <div className="bg-green-50 border border-green-100 text-green-600 text-sm p-3 rounded-xl mb-4">
                ✓ اطلاعات با موفقیت ذخیره شد
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">نام و نام خانوادگی</label>
                {editing ? (
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full bg-muted rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                ) : (
                  <p className="text-sm font-medium py-2.5">{user.name}</p>
                )}
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">ایمیل</label>
                {editing ? (
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full bg-muted rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    dir="ltr"
                  />
                ) : (
                  <p className="text-sm font-medium py-2.5 text-start">{user.email}</p>
                )}
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">شماره موبایل</label>
                {editing ? (
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full bg-muted rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                ) : (
                  <p className="text-sm font-medium py-2.5">{user.phone}</p>
                )}
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">تاریخ تولد</label>
                {editing ? (
                  <input
                    type="text"
                    defaultValue="۱۳۶۸/۰۳/۱۵"
                    className="w-full bg-muted rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                ) : (
                  <p className="text-sm font-medium py-2.5">۱۳۶۸/۰۳/۱۵</p>
                )}
              </div>
            </div>
          </div>

          {/* Addresses */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                آدرس‌های من
              </h3>
              <button className="flex items-center gap-1 text-sm text-primary hover:bg-secondary px-3 py-1.5 rounded-lg transition-colors">
                <Plus className="w-4 h-4" />
                افزودن آدرس
              </button>
            </div>
            <div className="space-y-3">
              {user.addresses.map((addr) => (
                <div key={addr.id} className="border border-border rounded-xl p-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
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
                  <div className="flex gap-1">
                    <button className="p-1.5 text-muted-foreground hover:text-primary transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    {!addr.isDefault && (
                      <button className="p-1.5 text-muted-foreground hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="font-bold text-lg mb-4">تنظیمات حساب</h3>
            <div className="space-y-4">
              {[
                { label: "دریافت خبرنامه ایمیل", checked: true },
                { label: "اطلاع‌رسانی پیشنهادات ویژه", checked: true },
                { label: "تأیید دو مرحله‌ای", checked: false },
              ].map((setting) => (
                <label key={setting.label} className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm">{setting.label}</span>
                  <input
                    type="checkbox"
                    defaultChecked={setting.checked}
                    className="w-4 h-4 accent-primary"
                  />
                </label>
              ))}
            </div>
            <div className="border-t border-border mt-4 pt-4">
              <button className="text-sm text-red-500 hover:underline">حذف حساب کاربری</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
