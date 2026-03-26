import { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [adding, setAdding] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');

  const handleAddToCart = () => {
    setAdding(true);
    onAddToCart({ ...product, colors: selectedColor ? [selectedColor] : product.colors });
    setTimeout(() => setAdding(false), 600);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col border border-gray-50 hover:border-green-100">
      {/* Image */}
      <div className="relative bg-gray-50 overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badge && (
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {product.badge}
            </span>
          )}
          {discount && discount > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              New
            </span>
          )}
        </div>
        {/* Wishlist */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
          aria-label="Wishlist"
        >
          <Heart
            size={15}
            className={wishlisted ? 'text-red-500 fill-red-500' : 'text-gray-400'}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-gray-900 leading-tight line-clamp-1 mb-0.5">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 line-clamp-1 mb-2">{product.description}</p>
        
        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-1.5 mt-1 mb-2">
            {product.colors.map(color => {
              const bgColor = color.toLowerCase().includes('white') ? '#f3f4f6' : 
                              color.toLowerCase().includes('black') ? '#1f2937' : 
                              color.toLowerCase().includes('silver') ? '#d1d5db' : 
                              color.toLowerCase().includes('blue') ? '#3b82f6' : 
                              color.toLowerCase().includes('red') ? '#ef4444' : 
                              color.toLowerCase().includes('green') ? '#22c55e' : 
                              color.toLowerCase().includes('pink') ? '#ec4899' : color.toLowerCase();
              return (
                <button
                  key={color}
                  title={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-4 h-4 rounded-full border border-gray-300 ${
                    selectedColor === color ? 'ring-2 ring-primary ring-offset-1' : ''
                  }`}
                  style={{ backgroundColor: bgColor }}
                />
              )
            })}
          </div>
        )}

        <div className="flex items-center gap-2 mt-auto mb-3">
          <span className="text-base font-bold text-gray-900">
            <sup className="text-xs font-sans">₦</sup>{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through font-sans">
              ₦{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={adding}
          className={`mt-auto w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
            adding
              ? 'bg-green-100 text-primary'
              : 'bg-gray-100 text-gray-700 hover:bg-primary hover:text-white hover:shadow-md hover:shadow-green-200'
          }`}
        >
          <ShoppingCart size={15} />
          {adding ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
