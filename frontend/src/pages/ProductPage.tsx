import React, { useState } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { Minus, Plus, ShoppingBag, ChevronLeft, ChevronRight, Truck, RotateCcw, Shield } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const PRODUCT_DATA: Record<string, {
  name: string;
  category: string;
  price: bigint;
  description: string;
  images: string[];
  details: string[];
  fabric: { label: string; value: string }[];
  sizeGuide: { size: string; chest: string; length: string }[];
}> = {
  'iron-stringer': {
    name: 'Iron Stringer',
    category: 'Stringer',
    price: BigInt(2999),
    description:
      'The Iron Stringer is engineered for the serious lifter who demands performance and style. Deep-cut armholes provide maximum range of motion during heavy lifts, while the moisture-wicking fabric keeps you dry through every grueling set. This is not just a vest — it\'s a statement.',
    images: [
      '/assets/generated/product-stringer.dim_600x600.png',
      '/assets/generated/product-tshirt.dim_600x600.png',
      '/assets/generated/product-pump-cover.dim_600x600.png',
    ],
    details: [
      'Deep-cut armholes for maximum range of motion',
      'Moisture-wicking technology keeps you dry',
      'Reinforced stitching for durability under heavy use',
      'Tagless design for all-day comfort',
      'Available in multiple colorways',
    ],
    fabric: [
      { label: 'Material', value: '85% Polyester, 15% Spandex' },
      { label: 'Weight', value: '160 GSM' },
      { label: 'Finish', value: 'Matte Performance' },
      { label: 'Care', value: 'Machine wash cold, tumble dry low' },
      { label: 'Origin', value: 'Made in India' },
    ],
    sizeGuide: [
      { size: 'XS', chest: '34–36"', length: '26"' },
      { size: 'S', chest: '36–38"', length: '27"' },
      { size: 'M', chest: '38–40"', length: '28"' },
      { size: 'L', chest: '40–42"', length: '29"' },
      { size: 'XL', chest: '42–44"', length: '30"' },
      { size: 'XXL', chest: '44–46"', length: '31"' },
    ],
  },
  'performance-tee': {
    name: 'Performance Tee',
    category: 'T-Shirt',
    price: BigInt(3999),
    description:
      'Ultra-lightweight performance fabric. Built for maximum range of motion during intense training sessions. The Performance Tee is your go-to for every workout.',
    images: [
      '/assets/generated/product-tshirt.dim_600x600.png',
      '/assets/generated/product-stringer.dim_600x600.png',
    ],
    details: [
      'Ultra-lightweight construction',
      'Four-way stretch fabric',
      'Anti-odor technology',
      'Flatlock seams prevent chafing',
      'Reflective logo detail',
    ],
    fabric: [
      { label: 'Material', value: '92% Polyester, 8% Elastane' },
      { label: 'Weight', value: '140 GSM' },
      { label: 'Finish', value: 'Dry-Fit Performance' },
      { label: 'Care', value: 'Machine wash cold, do not bleach' },
      { label: 'Origin', value: 'Made in India' },
    ],
    sizeGuide: [
      { size: 'XS', chest: '34–36"', length: '27"' },
      { size: 'S', chest: '36–38"', length: '28"' },
      { size: 'M', chest: '38–40"', length: '29"' },
      { size: 'L', chest: '40–42"', length: '30"' },
      { size: 'XL', chest: '42–44"', length: '31"' },
      { size: 'XXL', chest: '44–46"', length: '32"' },
    ],
  },
};

const FALLBACK_PRODUCT = PRODUCT_DATA['iron-stringer'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function ProductPage() {
  const { id } = useParams({ from: '/product/$id' });
  const navigate = useNavigate();
  const product = PRODUCT_DATA[id] ?? FALLBACK_PRODUCT;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation(0.1);
  const { ref: detailsRef, isVisible: detailsVisible } = useScrollAnimation(0.1);

  const formattedPrice = `₹${(Number(product.price) / 100).toFixed(0)}`;
  const originalPrice = `₹${(Number(product.price) / 100 * 1.3).toFixed(0)}`;

  const handleBuyNow = () => {
    navigate({ to: '/checkout' });
  };

  const handlePrevImage = () => {
    setSelectedImage((i) => (i === 0 ? product.images.length - 1 : i - 1));
  };

  const handleNextImage = () => {
    setSelectedImage((i) => (i === product.images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="min-h-screen bg-brand-black pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-white-muted">
          <button
            onClick={() => navigate({ to: '/' })}
            className="hover:text-brand-red transition-colors duration-200 flex items-center gap-1"
          >
            <ChevronLeft size={12} />
            Home
          </button>
          <span>/</span>
          <span className="text-brand-red">{product.name}</span>
        </nav>
      </div>

      {/* Product Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-brand-black-card border border-brand-black-border overflow-hidden group aspect-square">
              <img
                src={product.images[selectedImage]}
                alt={`${product.name} - view ${selectedImage + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Navigation arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-brand-black/80 border border-brand-black-border flex items-center justify-center text-brand-white hover:text-brand-red hover:border-brand-red transition-all duration-200 opacity-0 group-hover:opacity-100"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-brand-black/80 border border-brand-black-border flex items-center justify-center text-brand-white hover:text-brand-red hover:border-brand-red transition-all duration-200 opacity-0 group-hover:opacity-100"
                    aria-label="Next image"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
              {/* Category badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-brand-red text-brand-white text-xs font-bold uppercase tracking-widest px-3 py-1.5">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 border-2 overflow-hidden transition-all duration-200 ${
                      selectedImage === i
                        ? 'border-brand-red'
                        : 'border-brand-black-border hover:border-brand-white-muted'
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div
            ref={infoRef as React.RefObject<HTMLDivElement>}
            className={`section-animate ${infoVisible ? 'visible' : ''} flex flex-col`}
          >
            <span className="text-brand-red uppercase tracking-[0.4em] text-xs font-semibold mb-3">
              {product.category}
            </span>
            <h1 className="font-display text-5xl md:text-6xl text-brand-white tracking-wider mb-4">
              {product.name.toUpperCase()}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-display text-4xl text-brand-red">{formattedPrice}</span>
              <span className="text-brand-white-muted text-lg line-through">{originalPrice}</span>
              <span className="text-xs bg-brand-red/20 text-brand-red border border-brand-red/30 px-2 py-0.5 font-semibold">
                SAVE 23%
              </span>
            </div>

            <div className="w-16 h-px bg-brand-red mb-6" />

            {/* Description */}
            <p className="text-brand-white-muted text-sm leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-brand-white text-xs uppercase tracking-widest font-semibold">
                  Select Size
                </span>
                <a
                  href="#size-guide"
                  className="text-brand-red text-xs uppercase tracking-widest hover:text-brand-red-bright transition-colors"
                >
                  Size Guide →
                </a>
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

            {/* Quantity */}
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

            {/* BUY NOW */}
            <button
              onClick={handleBuyNow}
              className="btn-red w-full text-base flex items-center justify-center gap-3 py-4 mb-6"
            >
              <ShoppingBag size={18} />
              BUY NOW — {formattedPrice}
            </button>

            {/* Shipping / Returns / Guarantee */}
            <div className="grid grid-cols-3 gap-3 border border-brand-black-border p-4">
              {[
                { icon: <Truck size={16} />, label: 'Free Shipping', sub: 'Orders over ₹999' },
                { icon: <RotateCcw size={16} />, label: 'Easy Returns', sub: '7-day policy' },
                { icon: <Shield size={16} />, label: 'Guaranteed', sub: '100% authentic' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="flex justify-center text-brand-red mb-1">{item.icon}</div>
                  <div className="text-brand-white text-xs font-semibold uppercase tracking-wider">
                    {item.label}
                  </div>
                  <div className="text-brand-white-muted text-xs mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Sections */}
      <section
        ref={detailsRef as React.RefObject<HTMLDivElement>}
        className={`section-animate ${detailsVisible ? 'visible' : ''} bg-brand-black-soft border-t border-brand-black-border`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Product Description */}
            <div>
              <h3 className="font-display text-2xl text-brand-white tracking-wider mb-4">
                PRODUCT DETAILS
              </h3>
              <div className="w-10 h-0.5 bg-brand-red mb-5" />
              <ul className="space-y-3">
                {product.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-3 text-brand-white-muted text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            {/* Fabric Details */}
            <div>
              <h3 className="font-display text-2xl text-brand-white tracking-wider mb-4">
                FABRIC & CARE
              </h3>
              <div className="w-10 h-0.5 bg-brand-red mb-5" />
              <div className="space-y-3">
                {product.fabric.map((item) => (
                  <div key={item.label} className="flex justify-between text-sm border-b border-brand-black-border pb-2">
                    <span className="text-brand-white-muted uppercase tracking-wider text-xs">
                      {item.label}
                    </span>
                    <span className="text-brand-white text-right max-w-[55%]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Info */}
            <div>
              <h3 className="font-display text-2xl text-brand-white tracking-wider mb-4">
                SHIPPING INFO
              </h3>
              <div className="w-10 h-0.5 bg-brand-red mb-5" />
              <div className="space-y-4 text-sm text-brand-white-muted">
                <div>
                  <p className="text-brand-white font-semibold text-xs uppercase tracking-widest mb-1">
                    Standard Delivery
                  </p>
                  <p>5–7 business days · Free on orders over ₹999</p>
                </div>
                <div>
                  <p className="text-brand-white font-semibold text-xs uppercase tracking-widest mb-1">
                    Express Delivery
                  </p>
                  <p>2–3 business days · ₹149 flat rate</p>
                </div>
                <div>
                  <p className="text-brand-white font-semibold text-xs uppercase tracking-widest mb-1">
                    Returns
                  </p>
                  <p>7-day hassle-free returns. Item must be unworn and in original packaging.</p>
                </div>
                <div>
                  <p className="text-brand-white font-semibold text-xs uppercase tracking-widest mb-1">
                    COD Available
                  </p>
                  <p>Cash on delivery available for all orders across India.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Size Guide */}
      <section id="size-guide" className="bg-brand-black border-t border-brand-black-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto">
            <h3 className="font-display text-3xl text-brand-white tracking-wider mb-2 text-center">
              SIZE GUIDE
            </h3>
            <div className="red-divider" />
            <p className="text-brand-white-muted text-sm text-center mb-8">
              All measurements are in inches. When in doubt, size up.
            </p>
            <div className="border border-brand-black-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand-red">
                    <th className="text-brand-white font-bold uppercase tracking-widest text-xs py-3 px-4 text-left">
                      Size
                    </th>
                    <th className="text-brand-white font-bold uppercase tracking-widest text-xs py-3 px-4 text-center">
                      Chest
                    </th>
                    <th className="text-brand-white font-bold uppercase tracking-widest text-xs py-3 px-4 text-center">
                      Length
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.sizeGuide.map((row, i) => (
                    <tr
                      key={row.size}
                      className={`border-t border-brand-black-border ${
                        i % 2 === 0 ? 'bg-brand-black-card' : 'bg-brand-black-soft'
                      } ${selectedSize === row.size ? 'ring-1 ring-inset ring-brand-red' : ''}`}
                    >
                      <td className={`py-3 px-4 font-bold text-xs uppercase tracking-wider ${selectedSize === row.size ? 'text-brand-red' : 'text-brand-white'}`}>
                        {row.size}
                      </td>
                      <td className="py-3 px-4 text-brand-white-muted text-center">{row.chest}</td>
                      <td className="py-3 px-4 text-brand-white-muted text-center">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Buy Now Bar */}
      <div className="sticky bottom-0 z-40 bg-brand-black/95 backdrop-blur-md border-t border-brand-black-border py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-xl text-brand-white tracking-wider">
              {product.name.toUpperCase()}
            </p>
            <p className="text-brand-red font-bold text-sm">
              {formattedPrice} · Size: {selectedSize}
            </p>
          </div>
          <button
            onClick={handleBuyNow}
            className="btn-red text-sm flex items-center gap-2 shrink-0"
          >
            <ShoppingBag size={16} />
            BUY NOW
          </button>
        </div>
      </div>
    </div>
  );
}
