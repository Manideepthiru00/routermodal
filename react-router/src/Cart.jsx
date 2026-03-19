import { Link } from "react-router-dom";
import { Minus, Plus, ArrowLeft, Check, Info } from "lucide-react";
import { useState, useEffect } from "react";

const Cart = ({ cart, removeFromCart, updateQuantity }) => {
  const [recommended, setRecommended] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=4")
      .then((res) => res.json())
      .then((data) => setRecommended(data))
      .catch((err) => console.error(err));
  }, []);

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const totalOriginal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity * 1.3,
    0,
  );
  const finalPrice = subtotal * 0.9;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-500 max-w-[1400px] mx-auto px-4">
        <h2 className="text-3xl font-bold text-slate-800 mb-3 tracking-tight">
          Your Cart is Empty
        </h2>
        <Link
          to="/"
          className="mt-6 bg-[#0f62fe] text-white px-8 py-3 rounded font-semibold transition-all hover:bg-blue-700 flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500 max-w-[1100px] mx-auto w-full pt-6 pb-20">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-[13px] text-slate-400 mb-6 font-medium">
          <Link to="/" className="hover:text-slate-800 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-800">Vogue Cart</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-slate-800 hover:text-[#0f62fe] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-[32px] font-bold text-slate-900 tracking-tight leading-none">
              Vogue Cart
            </h1>
          </div>
          <span className="font-semibold text-[#0f62fe]">
            {cart.length} Courses in Cart
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="w-full lg:w-[65%]">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
            <input
              type="checkbox"
              className="w-[18px] h-[18px] rounded border-slate-300 text-[#0f62fe] focus:ring-[#0f62fe]"
            />
            <span className="text-[15px] font-medium text-slate-700">
              Select all
            </span>
          </div>

          <div className="divide-y divide-slate-200">
            {cart.map((item) => (
              <div key={item.id} className="py-6 flex gap-4">
                <div className="pt-1">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-[18px] h-[18px] rounded border-slate-300 text-[#0f62fe] focus:ring-[#0f62fe]"
                  />
                </div>

                <Link
                  to={`/product/${item.id}`}
                  className="shrink-0 w-32 h-24 bg-white border border-slate-100 rounded flex items-center justify-center p-2"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </Link>

                <div className="flex-1 flex flex-col min-w-0">
                  <div className="flex justify-between items-start gap-4">
                    <Link
                      to={`/product/${item.id}`}
                      className="hover:text-[#0f62fe] transition-colors pr-4"
                    >
                      <h3 className="font-bold text-[17px] text-slate-900 leading-snug line-clamp-2">
                        {item.title}🚀
                      </h3>
                    </Link>
                    <div className="text-right flex flex-col items-end">
                      <span className="text-[13px] text-slate-500 line-through mb-0.5">
                        ₹{(item.price * item.quantity * 1.3).toFixed(2)}
                      </span>
                      <span className="font-bold text-[22px] text-slate-900 leading-none">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <p className="text-[13px] text-slate-500 mt-1 mb-2">
                    By Fake Store Provider and 2 Other
                  </p>

                  <div className="flex items-center gap-2 text-[13px] text-slate-600 mb-2">
                    <span>14 total hours</span>
                    <span className="text-slate-300">•</span>
                    <span>20 lectures</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-[#0f62fe] font-medium capitalize">
                      {item.category}
                    </span>
                  </div>

                  {item.rating?.count < 50 && (
                    <div className="flex items-center gap-1.5 text-[12px] font-medium text-amber-500 mt-1 mb-2">
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px]">
                        !
                      </div>
                      Remaining for 10 students
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                    <div className="flex items-center gap-3 px-3 py-1.5 border border-slate-200 rounded text-sm font-medium">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="text-slate-500 hover:text-slate-800 disabled:opacity-30"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="text-slate-500 hover:text-slate-800"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button className="text-[13px] font-medium border border-slate-200 px-3 py-1.5 rounded hover:bg-slate-50 text-slate-700 transition-colors">
                      Move to Wishlist
                    </button>
                    <button className="text-[13px] font-medium border border-slate-200 px-3 py-1.5 rounded hover:bg-slate-50 text-slate-700 transition-colors">
                      Save for Later
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-[13px] font-medium border border-slate-200 px-3 py-1.5 rounded hover:bg-slate-50 text-slate-700 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-[35%]">
          <div className="bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-slate-100/50 p-6 md:p-8">
            <div className="text-center mb-6 border-b border-slate-100 pb-6">
              <div className="text-[15px] font-medium text-slate-600 mb-2">
                Subtotal:
              </div>
              <div className="text-[36px] font-bold text-slate-900 leading-none mb-1">
                ₹{finalPrice.toFixed(2)}
              </div>
              <div className="text-[16px] text-slate-400 line-through">
                ₹{totalOriginal.toFixed(2)}
              </div>
            </div>

            <button className="w-full bg-[#0f62fe] hover:bg-blue-700 text-white py-3.5 rounded font-bold transition-colors text-[15px] mb-8">
              Checkout Now
            </button>

            <div className="mb-6">
              <h3 className="font-bold text-slate-900 mb-3 text-[15px]">
                Promotions
              </h3>
              <div className="flex items-center gap-1.5 text-[12px] font-medium text-emerald-600 mb-3">
                <div className="bg-emerald-100 rounded-full p-0.5">
                  <Check className="w-3 h-3" />
                </div>
                Coupon code applied "Vogue2026" (10% Off){" "}
                <span className="ml-1 text-slate-400 cursor-pointer">×</span>
              </div>
              <div className="flex">
                <input
                  type="text"
                  defaultValue="Vogue2026"
                  className="flex-1 border border-slate-200 rounded-l px-4 py-2 text-[14px] text-slate-700 focus:outline-none focus:border-slate-300"
                />
                <button className="bg-slate-100 text-[#0f62fe] px-4 py-2 text-[14px] font-bold rounded-r border border-l-0 border-slate-200">
                  Apply
                </button>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/60 border-dashed rounded p-4">
              <p className="text-[13px] text-slate-600 leading-snug">
                Buy now, pay later for order of{" "}
                <strong>₹{(finalPrice / 4).toFixed(2)}</strong> and over with
                leterpay.
              </p>
              <div className="mt-2 font-black text-slate-800 tracking-tight text-lg">
                leterpay
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          You might also like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommended.map((prod) => (
            <div
              key={prod.id}
              className="bg-white border text-left border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group flex flex-col h-full"
            >
              <div className="relative h-48 bg-slate-50 p-6 flex justify-center items-center">
                <img
                  src={prod.image}
                  alt={prod.title}
                  className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
                />
                <div className="absolute bottom-3 right-3 bg-white/80 backdrop-blur w-8 h-8 rounded-full flex items-center justify-center shadow-sm">
                  <Info className="w-4 h-4 text-[#0f62fe]" />
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="mb-2 inline-block bg-cyan-50 px-2 py-0.5 rounded text-[11px] font-bold text-cyan-600 tracking-wide uppercase">
                  Bestseller
                </div>
                <h3 className="font-bold text-[15px] text-slate-900 leading-snug line-clamp-2 mb-1">
                  {prod.title}
                </h3>
                <p className="text-[13px] text-slate-500 mb-3">
                  {prod.category}
                </p>
                <div className="flex items-center gap-1 text-[13px] font-bold text-slate-700 mb-3 mt-auto">
                  <div className="flex text-amber-400 text-sm">★★★★★</div>
                  <span className="ml-1">{prod.rating?.rate}</span>
                  <span className="font-normal text-slate-400">
                    ({prod.rating?.count} ratings)
                  </span>
                </div>
                <div className="font-extrabold text-lg text-slate-900">
                  ₹{prod.price.toFixed(2)}
                  <span className="font-normal text-[13px] text-slate-400 line-through ml-2">
                    ₹{(prod.price * 1.5).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cart;
