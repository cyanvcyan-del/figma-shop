import { Link } from "react-router";
import { Heart, ChevronLeft } from "lucide-react";
import { products } from "../data/mockData";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { wishlist } = useAppContext();
  const wishlisted = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">خانه</Link>
        <ChevronLeft className="w-4 h-4" />
        <span>علاقه‌مندی‌ها</span>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Heart className="w-6 h-6 text-red-500" fill="currentColor" />
          علاقه‌مندی‌ها
          <span className="text-base font-normal text-muted-foreground">({wishlisted.length} محصول)</span>
        </h1>
      </div>

      {wishlisted.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">لیست علاقه‌مندی‌ها خالی است</h2>
          <p className="text-muted-foreground mb-6">محصولاتی که دوست دارید را ذخیره کنید تا بعداً خرید کنید</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
          >
            مشاهده محصولات
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {wishlisted.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
