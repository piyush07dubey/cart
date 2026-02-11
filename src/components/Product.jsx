import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/slices/cartSlice";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Product = ({ post }) => {
  const { cart } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const addtocart = () => {
    dispatch(add(post));
    toast.success("Item added to cart");
  };

  const removefromcart = () => {
    dispatch(remove(post.id));
    toast.success("Item removed from cart");
  };

  return (
    <div className="group relative bg-white/90 rounded-3xl border border-slate-100/70 shadow-[0_25px_45px_rgba(15,23,42,0.08)] hover:shadow-[0_45px_75px_rgba(15,23,42,0.16)] hover:-translate-y-1 transition-all duration-300 p-5 flex flex-col justify-between h-full overflow-hidden">
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-center h-48 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl overflow-hidden border border-white">
          <img
            src={post.image}
            alt={post.title}
            className="h-40 object-contain drop-shadow-sm transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1"
          />
        </div>

        <div className="space-y-2">
          <p className="text-lg font-semibold text-slate-900 tracking-tight line-clamp-1">
            {post.title}
          </p>
          <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
            {post.description}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-lg font-bold text-slate-900">
          ₹ {post.price}
        </p>

        {cart.some((p) => p.id === post.id) ? (
          <button
            onClick={removefromcart}
            className="px-4 py-2 text-sm font-semibold rounded-2xl bg-rose-50 text-rose-600 hover:bg-rose-100 transition-all duration-200 border border-rose-100"
          >
            Remove
          </button>
        ) : (
          <button
            onClick={addtocart}
            className="px-4 py-2 text-sm font-semibold rounded-2xl bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-200"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default Product;
