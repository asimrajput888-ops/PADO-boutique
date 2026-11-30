// app/shop/[id]/page.tsx (ya components/product/ProductDetails.tsx)
"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
// import { useCart } from "@/context/CartContext"; // Apna cart context import karo

// Ye wahi sizes hain jo screenshot mein hain
const sizesList = [
  "36S/28", "36R/28", "38T/30", "38S/30", "38R/30",
  "40T/32", "40S/32", "40R/32", "42T/34", "42S/34",
  "42R/34", "44T/36", "44S/36", "44R/36", "46T/38",
  "46S/38", "46R/38", "48T/40", "48S/40", "48R/40",
  "50T/42", "50S/42", "50R/42", "52T/44", "52S/44",
  "54R/44", "54T/46", "56S/46", "56R/46", "56T/48",
];

export default function ProductPage({ params }: { params: { id: string } }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // const { addToCart, openCart } = useCart(); // Apne cart functions

  // MOCK DATA: Ise baad mein Supabase se fetch karna
  const product = {
    id: params.id,
    title: "100% POLYESTER-009 Black",
    category: "SOLID SMART FIT SUITS",
    price: 299.0,
    description:
      "MEN'S SOLID SMART FIT BLACK FORMAL SUIT\nSTYLE: SP6022 COLORS: 009-BLACK FABRIC: 100% POLYESTER",
    image: "/placeholder-suit.jpg", // Apni image ka path
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size first.");
      return;
    }

    // Yahan tumhara Cart Context ka function call hoga:
    // addToCart({ ...product, size: selectedSize, quantity });
    
    console.log("Added to cart:", { size: selectedSize, qty: quantity });
    
    setIsAdded(true);
    // openCart(); // Cart drawer open karne ke liye
    
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
      
      {/* Left Side: Product Image */}
      <div className="bg-[#f8f8f8] rounded-lg aspect-[3/4] flex items-center justify-center sticky top-24 h-fit">
        {/* Yahan Next.js ka <Image /> use karna */}
        <span className="text-gray-400">Product Image Here</span>
      </div>

      {/* Right Side: Details & Size Grid */}
      <div className="flex flex-col">
        <p className="text-sm tracking-[0.2em] text-gray-500 uppercase mb-2">
          {product.category}
        </p>
        <h1 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
          {product.title}
        </h1>
        <p className="text-2xl font-semibold mb-6">${product.price.toFixed(2)}</p>

        <p className="text-gray-600 text-sm whitespace-pre-line mb-8 leading-relaxed">
          {product.description}
        </p>

        {/* Size Selection Grid */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">Size</h3>
            <button className="text-sm underline text-gray-500 hover:text-black">
              Size guide
            </button>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
            {sizesList.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`py-3 text-sm font-medium rounded border transition-all ${
                  selectedSize === size
                    ? "bg-[#1a2332] text-white border-[#1a2332]"
                    : "bg-white text-gray-800 border-gray-300 hover:border-gray-800"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity and Add to Cart */}
        <div className="flex flex-col sm:flex-row gap-4 mt-auto">
          <div className="flex items-center border border-gray-300 rounded-md w-full sm:w-32 h-14">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="flex-1 flex justify-center items-center hover:bg-gray-50 h-full"
            >
              <Minus size={16} />
            </button>
            <span className="flex-1 text-center font-medium">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="flex-1 flex justify-center items-center hover:bg-gray-50 h-full"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!selectedSize}
            className={`flex-1 h-14 font-bold tracking-wider rounded-md transition-colors ${
              !selectedSize
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : isAdded
                ? "bg-green-700 text-white"
                : "bg-[#1a2332] text-white hover:bg-black"
            }`}
          >
            {isAdded ? "ADDED TO CART" : "ADD TO CART"}
          </button>
        </div>

        {!selectedSize && (
          <p className="text-red-500 text-sm mt-3">
            Please select a size to continue.
          </p>
        )}
      </div>
    </div>
  );
}
