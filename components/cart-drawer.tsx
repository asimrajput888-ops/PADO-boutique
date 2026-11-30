// components/cart-drawer.tsx
"use client";

import { useState } from "react";
import { X } from "lucide-react";
// Agar tumhara apna Cart Context hai, toh usko yahan import karo:
// import { useCart } from "@/context/CartContext";

export default function CartDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Yahan form ki state hai
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });

  // MOCK DATA: Ise apne actual Cart Context se replace karna (jaise: const { cartItems, total } = useCart();)
  const cartItems = [
    {
      id: 1,
      title: "100% POLYESTER-009 Black",
      size: "46R/38",
      qty: 2,
      price: 299.0,
      image: "/placeholder-suit.jpg", 
    },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.13; // 13% HST
  const total = subtotal + tax;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // API route ko call kar rahe hain (jo humne pichle step mein banaya tha)
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: formData,
          items: cartItems,
          subtotal,
          tax,
          total,
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        // Yahan tumhara cart clear karne ka function call karna (e.g., clearCart())
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Error placing order. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-[#fcfcfc] h-full shadow-2xl flex flex-col overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-white sticky top-0 z-10">
          <h2 className="text-2xl font-serif text-gray-900">Your Cart</h2>
          <button
            onClick={onClose}
            className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {isSuccess ? (
          /* SUCCESS STATE */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white m-4 rounded-lg shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2 text-gray-900">Order Received!</h3>
            <p className="text-gray-600 mb-6 text-sm">
              Thank you, <span className="font-semibold">{formData.fullName}</span>. We have received your order.
            </p>
            <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg border border-gray-200 leading-relaxed">
              We will text and email you a secure payment link shortly to complete your order.
            </p>
            <button
              onClick={() => {
                setIsSuccess(false);
                onClose();
              }}
              className="mt-8 bg-[#1a2332] text-white px-8 py-4 rounded-md w-full font-bold tracking-wide hover:bg-black transition-colors"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          /* FORM STATE */
          <div className="p-6 flex-1 flex flex-col">
            
            {/* Cart Items */}
            <div className="space-y-5 mb-8">
              {cartItems.map((item, index) => (
                <div key={index} className="flex gap-4 border-b border-gray-200 pb-5">
                  <div className="w-20 h-24 bg-gray-200 rounded-md flex-shrink-0 overflow-hidden">
                    {/* <img src={item.image} alt={item.title} className="w-full h-full object-cover" /> */}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm text-gray-900">{item.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">Black · {item.size} · Qty {item.qty}</p>
                    <button className="text-red-600 text-xs mt-2 hover:underline">Remove</button>
                  </div>
                  <p className="font-bold text-sm text-gray-900">${(item.price * item.qty).toFixed(2)}</p>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-3 mb-6 text-sm bg-white p-4 rounded-lg border border-gray-100">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="text-green-600 font-medium">Free in GTA</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>HST (13%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg text-gray-900 pt-3 border-t border-gray-200 mt-2">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Customer Details Form */}
            <form onSubmit={handleSubmit} className="space-y-4 mt-auto">
              <input
                type="text" name="fullName" placeholder="Full name" required
                value={formData.fullName} onChange={handleInputChange}
                className="w-full border border-gray-300 bg-white p-3 rounded-md text-sm focus:outline-none focus:border-black transition-colors"
              />
              <input
                type="tel" name="phone" placeholder="Phone" required
                value={formData.phone} onChange={handleInputChange}
                className="w-full border border-gray-300 bg-white p-3 rounded-md text-sm focus:outline-none focus:border-black transition-colors"
              />
              <input
                type="email" name="email" placeholder="Email" required
                value={formData.email} onChange={handleInputChange}
                className="w-full border border-gray-300 bg-white p-3 rounded-md text-sm focus:outline-none focus:border-black transition-colors"
              />
              <input
                type="text" name="address" placeholder="Delivery address (skip for pickup)"
                value={formData.address} onChange={handleInputChange}
                className="w-full border border-gray-300 bg-white p-3 rounded-md text-sm focus:outline-none focus:border-black transition-colors"
              />
              <textarea
                name="notes" placeholder="Notes, alterations, wedding date"
                value={formData.notes} onChange={handleInputChange}
                className="w-full border border-gray-300 bg-white p-3 rounded-md text-sm h-24 resize-none focus:outline-none focus:border-black transition-colors"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#1a2332] text-white py-4 rounded-md font-bold text-sm tracking-widest hover:bg-black transition-colors disabled:opacity-70 mt-2"
              >
                {isSubmitting ? "PROCESSING..." : "PLACE ORDER"}
              </button>

              <p className="text-xs text-center text-gray-500 leading-relaxed mt-2 pb-4">
                We text and email you a secure payment link to complete your order.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
