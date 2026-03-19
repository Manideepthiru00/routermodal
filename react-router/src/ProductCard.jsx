import { Link } from 'react-router-dom';

const ProductCard = ({ product, isInCart, addToCart, removeFromCart }) => {
  return (
    <div className="bg-white rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 group border border-slate-100 hover:border-primary/20">
      <Link to={`/product/${product.id}`} className="relative h-56 pt-6 px-6 pb-2 flex items-center justify-center bg-white group-hover:bg-slate-50 transition-colors">
        <img 
          src={product.image} 
          alt={product.title} 
          className="h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out" 
        />
        {/* Rating badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-semibold px-2 py-1 rounded-full shadow-sm flex items-center gap-1 border border-slate-100">
          <span className="text-amber-400 text-sm">★</span> {product.rating?.rate}
        </div>
      </Link>
      
      <div className="p-5 flex flex-col flex-grow bg-white">
        <div className="text-xs font-medium text-primary mb-2 uppercase tracking-wider">{product.category}</div>
        <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
          <h3 className="font-semibold text-slate-800 text-lg mb-1 line-clamp-2 leading-tight min-h-[3rem]">{product.title}</h3>
        </Link>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed flex-grow">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
          <span className="text-2xl font-bold text-slate-900">₹{product.price.toFixed(2)}</span>
          
          {isInCart ? (
            <button 
              onClick={() => removeFromCart(product.id)}
              className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-95 text-sm"
            >
              Remove
            </button>
          ) : (
            <button 
              onClick={() => addToCart(product)}
              className="bg-slate-900 text-white hover:bg-primary px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md text-sm"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
