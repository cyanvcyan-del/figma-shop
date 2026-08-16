import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="text-9xl font-bold text-primary/10 leading-none mb-4 select-none">۴۰۴</div>
      <h1 className="text-3xl font-bold mb-3">صفحه پیدا نشد!</h1>
      <p className="text-muted-foreground mb-8 max-w-sm">
        صفحه‌ای که دنبالش می‌گردید وجود ندارد یا منتقل شده است.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
        >
          <Home className="w-4 h-4" />
          بازگشت به خانه
        </Link>
        <Link
          to="/products"
          className="flex items-center gap-2 border border-border px-6 py-3 rounded-xl font-semibold hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          مشاهده محصولات
        </Link>
      </div>
    </div>
  );
}
