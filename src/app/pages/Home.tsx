import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight, Zap, TrendingUp, Star, ArrowLeft, Truck, Shield, RefreshCw, Headphones } from "lucide-react";
import { products, categories, brands, heroSlides, formatPrice, discountPercent } from "../data/mockData";
import ProductCard from "../components/ProductCard";

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setCurrent((c) => (c + 1) % heroSlides.length);

  return (
    <div className="relative overflow-hidden rounded-2xl h-64 md:h-96 bg-gray-900">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-e from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center pe-8 ps-12 gap-3">
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full w-fit">
              {slide.badge}
            </span>
            <h2 className="text-white text-2xl md:text-4xl font-bold leading-tight">{slide.title}</h2>
            <p className="text-white/80 text-sm md:text-base max-w-sm">{slide.subtitle}</p>
            <Link
              to={slide.link}
              className="mt-2 inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors w-fit"
            >
              مشاهده محصولات
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ))}

      {/* Controls */}
      <button onClick={prev} className="absolute start-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
        <ChevronRight className="w-5 h-5 text-white" />
      </button>
      <button onClick={next} className="absolute end-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
        <ChevronLeft className="w-5 h-5 text-white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 start-1/2 -translate-x-1/2 flex gap-1.5">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-white w-5" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}

function SectionHeader({ title, icon, link }: { title: string; icon?: React.ReactNode; link?: string }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-2">
        {icon && <span className="text-primary">{icon}</span>}
        <h2 className="text-xl font-bold">{title}</h2>
        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
      </div>
      {link && (
        <Link to={link} className="flex items-center gap-1 text-sm text-primary hover:underline">
          مشاهده همه
          <ArrowLeft className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const newProducts = products.filter((p) => p.isNew).slice(0, 6);
  const amazingDeal = products.find((p) => p.isAmazingDeal);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-12">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <HeroSlider />
        </div>
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-2xl h-[7.5rem] lg:flex-1 bg-gradient-to-br from-purple-600 to-purple-800">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=200&fit=crop&auto=format"
              alt="هدفون"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div className="relative p-4">
              <p className="text-white font-bold">لوازم جانبی</p>
              <p className="text-white/80 text-xs mt-1">تا ۴۰٪ تخفیف</p>
              <Link to="/products?category=لوازم جانبی" className="mt-2 inline-block text-xs bg-white/20 text-white px-3 py-1 rounded-lg hover:bg-white/30 transition-colors">
                خرید کنید
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl h-[7.5rem] lg:flex-1 bg-gradient-to-br from-rose-600 to-rose-800">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=200&fit=crop&auto=format"
              alt="پوشاک"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div className="relative p-4">
              <p className="text-white font-bold">مد و پوشاک</p>
              <p className="text-white/80 text-xs mt-1">کلکسیون پاییز ۱۴۰۳</p>
              <Link to="/products?category=پوشاک" className="mt-2 inline-block text-xs bg-white/20 text-white px-3 py-1 rounded-lg hover:bg-white/30 transition-colors">
                خرید کنید
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl h-[7.5rem] lg:flex-1 bg-gradient-to-br from-teal-600 to-teal-800">
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=200&fit=crop&auto=format"
              alt="خانه"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div className="relative p-4">
              <p className="text-white font-bold">خانه و آشپزخانه</p>
              <p className="text-white/80 text-xs mt-1">بهترین قیمت‌ها</p>
              <Link to="/products?category=خانه" className="mt-2 inline-block text-xs bg-white/20 text-white px-3 py-1 rounded-lg hover:bg-white/30 transition-colors">
                خرید کنید
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: <Truck className="w-6 h-6" />, title: "ارسال رایگان", desc: "برای خریدهای بالای ۵۰۰ هزار تومان" },
          { icon: <Shield className="w-6 h-6" />, title: "ضمانت اصالت", desc: "تضمین اصل بودن همه کالاها" },
          { icon: <RefreshCw className="w-6 h-6" />, title: "بازگشت آسان", desc: "تا ۷ روز امکان مرجوعی" },
          { icon: <Headphones className="w-6 h-6" />, title: "پشتیبانی ۲۴/۷", desc: "همیشه در کنار شما هستیم" },
        ].map((item) => (
          <div key={item.title} className="bg-card rounded-xl p-4 flex items-center gap-3 border border-border">
            <div className="text-primary flex-shrink-0">{item.icon}</div>
            <div>
              <p className="font-semibold text-sm">{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <section>
        <SectionHeader title="دسته‌بندی‌ها" link="/products" />
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.name.split(" ")[0])}`}
              className="group flex flex-col items-center gap-2 bg-card rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-transform group-hover:scale-110"
                style={{ backgroundColor: cat.color + "20" }}
              >
                {cat.icon}
              </div>
              <span className="text-xs font-medium text-center leading-4">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Amazing Deal */}
      {amazingDeal && (
        <section>
          <SectionHeader title="پیشنهاد شگفت‌انگیز" icon={<Zap className="w-5 h-5" />} />
          <div className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-shrink-0">
              <img
                src={amazingDeal.image}
                alt={amazingDeal.name}
                className="w-48 h-48 object-cover rounded-xl"
              />
            </div>
            <div className="flex-1 space-y-3">
              <span className="inline-block bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                ویژه امروز – تا پایان موجودی
              </span>
              <h3 className="text-xl font-bold">{amazingDeal.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{amazingDeal.description}</p>
              <div>
                <p className="text-muted-foreground text-sm line-through">{formatPrice(amazingDeal.originalPrice)}</p>
                <p className="text-3xl font-bold text-red-600">{formatPrice(amazingDeal.price)}</p>
                <p className="text-sm text-red-500 font-medium">{discountPercent(amazingDeal.price, amazingDeal.originalPrice)}٪ تخفیف ویژه</p>
              </div>
              <Link
                to={`/products/${amazingDeal.id}`}
                className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors"
              >
                خرید فوری
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section>
        <SectionHeader title="محصولات پیشنهادی" icon={<TrendingUp className="w-5 h-5" />} link="/products" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section>
        <SectionHeader title="تازه‌واردها" icon={<Star className="w-5 h-5" />} link="/products?sort=new" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {newProducts.map((p) => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>
      </section>

      {/* Brands */}
      <section>
        <SectionHeader title="برندهای منتخب" link="/products" />
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              to={`/products?brand=${encodeURIComponent(brand.name)}`}
              className="bg-card rounded-xl p-3 flex flex-col items-center gap-2 border border-border hover:border-primary/30 hover:shadow-md transition-all group"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-10 h-10 object-cover rounded-lg"
              />
              <span className="text-xs font-medium text-center">{brand.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Ad banners */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative rounded-2xl overflow-hidden h-40 bg-gradient-to-br from-indigo-600 to-purple-700">
          <img
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=200&fit=crop&auto=format"
            alt="لپ‌تاپ"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="relative p-6 h-full flex flex-col justify-center">
            <p className="text-white/80 text-sm">فروش ویژه</p>
            <p className="text-white text-2xl font-bold mt-1">لپ‌تاپ‌های حرفه‌ای</p>
            <p className="text-white/70 text-sm mt-1">بهترین قیمت برای بهترین عملکرد</p>
            <Link to="/products?category=لپ‌تاپ" className="mt-3 w-fit text-xs bg-white/20 text-white border border-white/30 px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
              مشاهده محصولات
            </Link>
          </div>
        </div>
        <div className="relative rounded-2xl overflow-hidden h-40 bg-gradient-to-br from-amber-500 to-orange-600">
          <img
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=200&fit=crop&auto=format"
            alt="ورزش"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="relative p-6 h-full flex flex-col justify-center">
            <p className="text-white/80 text-sm">کلکسیون جدید</p>
            <p className="text-white text-2xl font-bold mt-1">ورزش و سلامت</p>
            <p className="text-white/70 text-sm mt-1">تجهیزات ورزشی با بهترین قیمت</p>
            <Link to="/products?category=پوشاک" className="mt-3 w-fit text-xs bg-white/20 text-white border border-white/30 px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
              مشاهده محصولات
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
