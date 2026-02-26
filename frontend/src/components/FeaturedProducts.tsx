import React, { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from '@tanstack/react-router';
import { Minus, Plus, ShoppingBag } from 'lucide-react';

const FEATURED_PRODUCT = {
  name: 'Iron Stringer',
  category: 'Stringer',
  price: BigInt(2999),
  description:
    'Deep-cut stringer vest for maximum muscle exposure. Moisture-wicking fabric keeps you dry through every set. Built for the serious lifter who trains without limits.',
  image: '/assets/generated/product-stringer.dim_600x600.png',
};

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function FeaturedProducts() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation(0.1);
  const { ref: productRef, isVisible: productVisible } = useScrollAnimation(0.15);
  const navigate = useNavigate();

  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  const formattedPrice = `₹${(Number(FEATURED_PRODUCT.price) / 100).toFixed(0)}`;

  const handleBuyNow = () => {
    navigate({ to: '/checkout' });
  };

  const handleViewDetails = () => {
    navigate({ to: '/product/$id', params: { id: 'iron-stringer' } });
  };

  return (
    <section id="products" className="py-20 md:py-28 bg-brand-black-soft relative">
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className={`section-animate ${sectionVisible ? 'visible' : ''} text-center mb-16`}
        >
          <span className="text-brand-red uppercase tracking-[0.4em] text-xs font-semibold">
            Featured Drop
          </span>
          <h2 className="font-display text-4xl md:text-6xl text-brand-white tracking-wider mt-3">
            THE MAIN EVENT
          </h2>
          <div className="red-divider" />
          <p className="text-brand-white-muted text-sm md:text-base max-w-xl mx-auto mt-4">
            One product. Zero compromises. Built for those who train without limits.
          </p>
        </div>

        {/* Single Featured Product */}
        <div
          ref={productRef as React.RefObject<HTMLDivElement>}
          className={`section-animate ${productVisible ? 'visible' : ''} max-w-5xl mx-auto`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-brand-black-border card-glow transition-all duration-500">
            {/* Product Image */}
            <div className="relative bg-brand-black-card overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-red/5 to-transparent pointer-events-none z-10" />
              <img
                src={FEATURED_PRODUCT.image}
                alt={FEATURED_PRODUCT.name}
                className="w-full h-full object-cover min-h-[400px] lg:min-h-[560px] transition-transform duration-700 group-hover:scale-105"
              />
              {/* Category Badge */}
              <div className="absolute top-4 left-4 z-20">
                <span className="bg-brand-red text-brand-white text-xs font-bold uppercase tracking-widest px-3 py-1.5">
                  {FEATURED_PRODUCT.category}
                </span>
              </div>
              {/* View Details overlay */}
              <button
                onClick={handleViewDetails}
                className="absolute bottom-4 left-4 right-4 z-20 bg-brand-black/80 border border-brand-black-border text-brand-white-muted text-xs uppercase tracking-widest py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-brand-red hover:border-brand-red"
              >
                View Full Details
              </button>
            </div>

            {/* Product Info */}
            <div className="bg-brand-black-card p-8 lg:p-12 flex flex-col justify-center">
              {/* Name */}
              <h3 className="font-display text-4xl md:text-5xl text-brand-white tracking-wider mb-2">
                {FEATURED_PRODUCT.name.toUpperCase()}
              </h3>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-display text-3xl text-brand-red">{formattedPrice}</span>
                <span className="text-brand-white-muted text-sm line-through">
                  ₹{(Number(FEATURED_PRODUCT.price) / 100 * 1.3).toFixed(0)}
                </span>
                <span className="text-xs bg-brand-red/20 text-brand-red border border-brand-red/30 px-2 py-0.5 font-semibold">
                  SAVE 23%
                </span>
              </div>

              {/* Description */}
              <p className="text-brand-white-muted text-sm leading-relaxed mb-8">
                {FEATURED_PRODUCT.description}
              </p>

              {/* Size Selector */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-brand-white text-xs uppercase tracking-widest font-semibold">
                    Size
                  </span>
                  <button
                    onClick={handleViewDetails}
                    className="text-brand-red text-xs uppercase tracking-widest hover:text-brand-red-bright transition-colors"
                  >
                    Size Guide →
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-10 text-sm font-bold uppercase tracking-wider border transition-all duration-200 ${
                        selectedSize === size
                          ? 'bg-brand-red border-brand-red text-brand-white'
                          : 'bg-transparent border-brand-black-border text-brand-white-muted hover:border-brand-red hover:text-brand-red'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <span className="text-brand-white text-xs uppercase tracking-widest font-semibold block mb-3">
                  Quantity
                </span>
                <div className="flex items-center gap-0 w-fit border border-brand-black-border">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-brand-white-muted hover:text-brand-red hover:bg-brand-black-border transition-all duration-200"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-12 h-10 flex items-center justify-center text-brand-white font-bold text-sm border-x border-brand-black-border">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-10 flex items-center justify-center text-brand-white-muted hover:text-brand-red hover:bg-brand-black-border transition-all duration-200"
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* BUY NOW Button */}
              <button
                onClick={handleBuyNow}
                className="btn-red w-full text-base flex items-center justify-center gap-3 py-4"
              >
                <ShoppingBag size={18} />
                BUY NOW
              </button>

              {/* Trust badges */}
              <div className="mt-6 flex flex-wrap gap-4 text-brand-white-muted text-xs uppercase tracking-widest">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red inline-block" />
                  Free Shipping
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red inline-block" />
                  Easy Returns
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red inline-block" />
                  Premium Quality
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* View All CTA */}
        <div className={`section-animate ${sectionVisible ? 'visible' : ''} text-center mt-12`}>
          <button
            onClick={handleViewDetails}
            className="btn-outline-red text-sm"
          >
            View Full Collection
          </button>
        </div>
      </div>
    </section>
  );
}
