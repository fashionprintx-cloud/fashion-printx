import React, { useState, useEffect } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  name: string;
  price: bigint | number;
  image: string;
  category: string;
  description?: string;
  delay?: number;
  isVisible?: boolean;
}

export default function ProductCard({
  name,
  price,
  image,
  category,
  description,
  delay = 0,
  isVisible = true,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const priceNum = typeof price === 'bigint' ? Number(price) : price;
  const formattedPrice = (priceNum / 100).toFixed(2);
  const priceBigInt = typeof price === 'bigint' ? price : BigInt(price);

  const handleAddToCart = () => {
    addToCart({ name, price: priceBigInt, image, category });
    setAdded(true);
  };

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <div
      className={`section-animate ${isVisible ? 'visible' : ''} group relative bg-brand-black-card border border-brand-black-border card-glow transition-all duration-500 overflow-hidden`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Category Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="bg-brand-red text-brand-white text-xs uppercase tracking-widest px-3 py-1 font-semibold">
          {category}
        </span>
      </div>

      {/* Product Image */}
      <div className="relative overflow-hidden aspect-square bg-brand-black">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Red overlay on hover */}
        <div className="absolute inset-0 bg-brand-red/0 group-hover:bg-brand-red/10 transition-all duration-500" />
      </div>

      {/* Card Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-display text-xl md:text-2xl text-brand-white tracking-wider leading-tight">
            {name.toUpperCase()}
          </h3>
          <span className="font-display text-xl text-brand-red ml-3 shrink-0">
            ${formattedPrice}
          </span>
        </div>

        {description && (
          <p className="text-brand-white-muted text-sm leading-relaxed mb-5">
            {description}
          </p>
        )}

        <div className="red-divider-left w-8 mb-5" />

        <button
          onClick={handleAddToCart}
          className={`btn-red w-full flex items-center justify-center gap-2 text-sm transition-all duration-200 ${
            added ? 'opacity-90' : ''
          }`}
        >
          {added ? (
            <>
              <Check size={16} />
              Added!
            </>
          ) : (
            <>
              <ShoppingBag size={16} />
              Shop Now
            </>
          )}
        </button>
      </div>
    </div>
  );
}
