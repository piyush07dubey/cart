import React from "react";
import { FaTrash } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { remove } from "../redux/slices/cartSlice";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Cartitem = ({ item, itemindex }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success("Item removed from cart");
  };

  return (
    <div className="w-full bg-white/95 rounded-3xl shadow-[0_18px_40px_rgba(15,23,42,0.08)] hover:shadow-[0_28px_60px_rgba(15,23,42,0.14)] transition-all duration-300 p-4 sm:p-5 flex flex-col sm:flex-row gap-6 border border-slate-100/80">
      <div className="w-full sm:w-40 flex-shrink-0 flex items-center justify-center rounded-2xl bg-slate-50 border border-white">
        <img
          src={item.image}
          alt={item.title}
          className="h-32 object-contain drop-shadow-sm"
        />
      </div>

      <div className="flex flex-col justify-between flex-1 gap-3">
        <div className="space-y-2">
          <p className="text-lg font-semibold text-slate-900 line-clamp-1">
            {item.title}
          </p>
          <p className="text-sm text-slate-500 line-clamp-2">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-2">
          <p className="text-base font-bold text-slate-900">
            ₹ {item.price}
          </p>

          <div
            onClick={removeFromCart}
            className="p-2 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-500 hover:text-rose-600 cursor-pointer transition-all duration-200 border border-rose-100"
          >
            <FaTrash size={16} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cartitem;
