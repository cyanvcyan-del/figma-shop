import { useState } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronDown } from "lucide-react";

const faqs = [
  {
    category: "خرید و سفارش",
    items: [
      { q: "چطور می‌توانم سفارش ثبت کنم؟", a: "برای ثبت سفارش، محصول مورد نظر خود را به سبد خرید اضافه کنید، سپس مراحل پرداخت را تکمیل کنید. برای ثبت سفارش نیازی به حساب کاربری ندارید، اما داشتن حساب کاربری تجربه بهتری به شما می‌دهد." },
      { q: "آیا می‌توانم سفارشم را لغو کنم؟", a: "تا قبل از ارسال سفارش، می‌توانید از طریق داشبورد کاربری یا تماس با پشتیبانی، سفارش خود را لغو کنید. پس از ارسال، امکان لغو وجود ندارد اما می‌توانید از مرجوعی کالا استفاده کنید." },
      { q: "حداقل مبلغ سفارش چقدر است؟", a: "هیچ حداقل مبلغی برای سفارش وجود ندارد. اما برای بهره‌مندی از ارسال رایگان، مبلغ سفارش باید بیش از ۵۰۰,۰۰۰ تومان باشد." },
    ],
  },
  {
    category: "ارسال و تحویل",
    items: [
      { q: "مدت زمان ارسال سفارش چقدر است؟", a: "بسته به روش ارسال انتخابی، زمان تحویل متفاوت است: پست پیشتاز ۳ تا ۵ روز کاری، پست سریع ۱ تا ۲ روز کاری، و ارسال پیک همان روز (برای تهران) انجام می‌شود." },
      { q: "ارسال رایگان چه شرایطی دارد؟", a: "برای سفارش‌های بالای ۵۰۰,۰۰۰ تومان، هزینه ارسال پست پیشتاز به صورت رایگان محاسبه می‌شود. این شرط برای تمام نقاط ایران اعمال می‌شود." },
      { q: "آیا می‌توانم سفارشم را پیگیری کنم؟", a: "بله، پس از ارسال سفارش، کد پیگیری از طریق پیامک و ایمیل برای شما ارسال می‌شود. همچنین از طریق داشبورد کاربری خود می‌توانید وضعیت سفارش را مشاهده کنید." },
    ],
  },
  {
    category: "مرجوعی و ضمانت",
    items: [
      { q: "شرایط مرجوعی کالا چیست؟", a: "تا ۷ روز پس از دریافت کالا، در صورتی که محصول آسیب ندیده و در شرایط اولیه باشد، می‌توانید آن را مرجوع کنید. برخی محصولات شرایط خاصی دارند که در صفحه محصول ذکر شده است." },
      { q: "ضمانت اصالت کالا چیست؟", a: "دیجی‌مارت ضمانت می‌کند که تمام کالاهای فروشگاه ۱۰۰٪ اصل و دارای گارانتی معتبر هستند. در صورت مشاهده هرگونه تخلف، هزینه کامل کالا بازپرداخت می‌شود." },
      { q: "گارانتی محصولات چقدر است؟", a: "گارانتی محصولات بر اساس نوع کالا و برند متفاوت است. اطلاعات کامل گارانتی در صفحه هر محصول درج شده است. معمولاً گارانتی الکترونیک ۱۲ تا ۲۴ ماه است." },
    ],
  },
  {
    category: "حساب کاربری",
    items: [
      { q: "چطور حساب کاربری ایجاد کنم؟", a: "از منوی بالای سایت گزینه 'ثبت‌نام' را انتخاب کنید. اطلاعات خواسته‌شده را وارد کرده و حساب کاربری خود را فعال کنید." },
      { q: "رمز عبورم را فراموش کرده‌ام، چطور بازیابی کنم؟", a: "در صفحه ورود روی 'فراموشی رمز عبور' کلیک کنید. ایمیل خود را وارد کنید تا لینک بازیابی برایتان ارسال شود." },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-sm font-medium text-start hover:text-primary transition-colors"
      >
        <span>{q}</span>
        <ChevronDown className={`w-4 h-4 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="pb-4 text-sm text-muted-foreground leading-7">{a}</div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">خانه</Link>
        <ChevronLeft className="w-4 h-4" />
        <span>سوالات متداول</span>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold mb-2">سوالات متداول</h1>
        <p className="text-muted-foreground text-sm">پاسخ به رایج‌ترین سوالات مشتریان دیجی‌مارت</p>
      </div>

      <div className="space-y-4">
        {faqs.map((section) => (
          <div key={section.category} className="bg-card border border-border rounded-2xl p-5">
            <h2 className="font-bold text-primary mb-2">{section.category}</h2>
            {section.items.map((item) => (
              <FAQItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-primary/10 to-teal-50 rounded-2xl p-6 mt-6 text-center">
        <p className="font-bold mb-2">پاسخ سوالتان را نیافتید؟</p>
        <p className="text-sm text-muted-foreground mb-4">با تیم پشتیبانی ما در تماس باشید</p>
        <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-primary/90 transition-colors">
          تماس با ما
        </Link>
      </div>
    </div>
  );
}
