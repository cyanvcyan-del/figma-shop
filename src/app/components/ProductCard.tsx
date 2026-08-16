import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router";
import { Product, formatPrice, discountPercent } from "../data/mockData";
import { useAppContext } from "../context/AppContext";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useAppContext();
  const inWishlist = isInWishlist(product.id);
  const discount = discountPercent(product.price, product.originalPrice);

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden group hover:shadow-md transition-all duration-200 flex flex-col">
      {/* Image */}
      <Link to={`/products/${product.id}`} className="relative block overflow-hidden bg-muted/30">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${compact ? "h-36" : "h-52"}`}
        />
        {/* Badges */}
        <div className="absolute top-2 end-2 flex flex-col gap-1">
          {discount > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
              {discount}٪
            </span>
          )}
          {product.isNew && (
            <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
              جدید
            </span>
          )}
          {!product.inStock && (
            <span className="bg-gray-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
              ناموجود
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
          className={`absolute top-2 start-2 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            inWishlist
              ? "bg-red-500 text-white"
              : "bg-white/80 text-gray-600 opacity-0 group-hover:opacity-100"
          }`}
        >
          <Heart className="w-4 h-4" fill={inWishlist ? "currentColor" : "none"} />
        </button>
      </Link>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
        <Link to={`/products/${product.id}`} className="text-sm font-medium leading-5 line-clamp-2 hover:text-primary transition-colors flex-1">
          {product.name}
        </Link>

        {/* Rating */}
        {!compact && (
          <div className="flex items-center gap-1 mt-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="w-3 h-3"
                  fill={s <= Math.round(product.rating) ? "#F59E0B" : "none"}
                  stroke={s <= Math.round(product.rating) ? "#F59E0B" : "#D1D5DB"}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          </div>
        )}

        {/* Price */}
        <div className="mt-3">
          {discount > 0 && (
            <p className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </p>
          )}
          <p className={`font-bold text-red-600 ${compact ? "text-sm" : "text-base"}`}>
            {formatPrice(product.price)}
          </p>
        </div>

        {/* Add to Cart */}
        {!compact && (
          <button
            onClick={() => product.inStock && addToCart(product)}
            disabled={!product.inStock}
            className={`mt-3 w-full py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
              product.inStock
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {product.inStock ? "افزودن به سبد" : "ناموجود"}
          </button>
        )}
      </div>
    </div>
  );
}
