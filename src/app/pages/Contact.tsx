import { useState } from "react";
import { Link } from "react-router";
import { ChevronLeft, Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">خانه</Link>
        <ChevronLeft className="w-4 h-4" />
        <span>تماس با ما</span>
      </div>

      <h1 className="text-2xl font-bold mb-2">تماس با ما</h1>
      <p className="text-muted-foreground mb-8">تیم پشتیبانی دیجی‌مارت آماده پاسخگویی به سوالات شماست</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact Info */}
        <div className="space-y-4">
          {[
            { icon: Phone, title: "تلفن", info: "۰۲۱-۴۲۵۵۱۰۰۰", sub: "شنبه تا پنج‌شنبه، ۸ تا ۲۰" },
            { icon: Mail, title: "ایمیل", info: "support@digimart.ir", sub: "پاسخ در کمتر از ۲۴ ساعت" },
            { icon: MapPin, title: "آدرس", info: "تهران، ولیعصر", sub: "برج دیجی‌مارت، طبقه ۱۲" },
            { icon: Clock, title: "ساعات کاری", info: "۸ صبح تا ۸ شب", sub: "شنبه تا پنج‌شنبه" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-card border border-border rounded-xl p-4 flex items-start gap-3">
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-sm mt-0.5">{item.info}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Form */}
        <div className="md:col-span-2 bg-card border border-border rounded-2xl p-6">
          {sent ? (
            <div className="text-center py-8">
              <p className="text-5xl mb-4">✉️</p>
              <h3 className="text-xl font-bold mb-2 text-green-600">پیام شما ارسال شد!</h3>
              <p className="text-muted-foreground text-sm">کارشناسان ما در اسرع وقت با شما تماس خواهند گرفت.</p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }} className="mt-4 text-primary hover:underline text-sm">
                ارسال پیام جدید
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-lg font-bold mb-5">ارسال پیام</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">نام و نام خانوادگی</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full bg-muted rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">ایمیل</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full bg-muted rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                      dir="ltr"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">موضوع</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    required
                    className="w-full bg-muted rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="">انتخاب موضوع...</option>
                    <option>سوال درباره محصول</option>
                    <option>پیگیری سفارش</option>
                    <option>مرجوعی کالا</option>
                    <option>گزارش مشکل فنی</option>
                    <option>همکاری با ما</option>
                    <option>سایر موارد</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">متن پیام</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="پیام خود را اینجا بنویسید..."
                    className="w-full bg-muted rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  ارسال پیام
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
