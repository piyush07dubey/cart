import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/Cartitem";
import { useState, useEffect } from "react";

const Cart = () => {
  const { cart } = useSelector((state) => state.cart);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 sm:px-8 lg:px-12 pt-28 pb-16">
      {cart.length > 0 ? (
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          <div className="lg:col-span-2 flex flex-col gap-6">
            {cart.map((item, index) => (
              <CartItem key={item.id} item={item} itemIndex={index} />
            ))}
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-[0_25px_60px_rgba(15,23,42,0.35)] border border-white/15 p-6 h-fit sticky top-28 text-white">
            <div className="mb-6">
              <p className="text-2xl font-bold">Your Cart</p>
              <p className="text-slate-200 text-sm mt-1">Summary</p>
            </div>

            <p className="text-slate-200 mb-4">
              <span className="font-medium text-white">
                Total Items: {cart.length}
              </span>
            </p>

            <div className="border-t border-white/10 pt-4">
              <p className="text-lg font-semibold text-white">
                Total Amount:
              </p>
              <p className="text-3xl font-bold text-emerald-300 mt-1">
                ₹ {totalAmount}
              </p>
            </div>

            <button className="w-full mt-6 bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 hover:opacity-95 text-white font-semibold py-3 rounded-2xl transition-all duration-200 shadow-lg shadow-indigo-500/30">
              Checkout Now
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[60vh] bg-white/10 rounded-3xl shadow-[0_25px_60px_rgba(15,23,42,0.35)] border border-white/15 max-w-md mx-auto backdrop-blur-xl text-white">
          <h1 className="text-2xl font-semibold mb-4">
            Cart Empty
          </h1>
          <Link to="/">
            <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 hover:opacity-95 text-white rounded-2xl font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/40">
              Shop Now
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
