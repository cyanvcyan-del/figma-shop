import { Link } from "react-router";
import { ChevronLeft, Package, Users, Award, TrendingUp } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">خانه</Link>
        <ChevronLeft className="w-4 h-4" />
        <span>درباره ما</span>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-primary to-teal-700 rounded-2xl p-8 mb-8 text-white text-center">
        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Package className="w-9 h-9" />
        </div>
        <h1 className="text-3xl font-bold mb-3">درباره دیجی‌مارت</h1>
        <p className="text-white/80 max-w-2xl mx-auto leading-7">
          دیجی‌مارت یکی از بزرگترین فروشگاه‌های آنلاین ایران است که از سال ۱۳۹۵ با هدف ارائه بهترین تجربه خرید آنلاین به مشتریان ایرانی فعالیت می‌کند.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Users, value: "+۲ میلیون", label: "مشتری فعال" },
          { icon: Package, value: "+۵۰۰ هزار", label: "محصول موجود" },
          { icon: Award, value: "+۱۲۰۰", label: "برند معتبر" },
          { icon: TrendingUp, value: "+۸ سال", label: "سابقه فعالیت" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-card border border-border rounded-xl p-5 text-center">
              <Icon className="w-7 h-7 text-primary mx-auto mb-2" />
              <p className="text-xl font-bold">{item.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
            </div>
          );
        })}
      </div>

      {/* Story */}
      <div className="bg-card border border-border rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">داستان ما</h2>
        <div className="space-y-4 text-sm text-muted-foreground leading-7">
          <p>
            دیجی‌مارت در سال ۱۳۹۵ توسط گروهی از متخصصان حوزه فناوری و تجارت الکترونیک تأسیس شد. هدف اصلی ما از همان ابتدا ایجاد یک پلتفرم معتمد، سریع و کاربرپسند برای خرید آنلاین بود.
          </p>
          <p>
            امروز، با بیش از ۲ میلیون مشتری فعال و همکاری با هزاران فروشنده معتبر از سراسر کشور، دیجی‌مارت به یکی از معتبرترین فروشگاه‌های آنلاین ایران تبدیل شده است.
          </p>
          <p>
            ما متعهد هستیم که بهترین محصولات را با بهترین قیمت، سریع‌ترین ارسال و قوی‌ترین پشتیبانی به دست مشتریان عزیزمان برسانیم.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="text-xl font-bold mb-4">ارزش‌های ما</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { emoji: "🎯", title: "اصالت", desc: "تضمین اصل بودن تمام کالاهای فروشگاه با گواهی معتبر" },
            { emoji: "⚡", title: "سرعت", desc: "ارسال سریع و به موقع سفارشات به سراسر کشور" },
            { emoji: "💚", title: "اعتماد", desc: "شفافیت کامل در قیمت‌گذاری و خدمات پس از فروش" },
          ].map((v) => (
            <div key={v.title} className="bg-muted/50 rounded-xl p-4 text-center">
              <p className="text-3xl mb-2">{v.emoji}</p>
              <p className="font-bold mb-1">{v.title}</p>
              <p className="text-xs text-muted-foreground leading-5">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
