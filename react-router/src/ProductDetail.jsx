import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, CheckCircle } from 'lucide-react';

const ProductDetail = ({ addToCart, removeFromCart, isInCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch product');
        }
        const data = await response.json();
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-primary"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-2xl shadow-sm text-center max-w-lg mx-auto mt-10">
        <h3 className="font-bold text-xl mb-2">Product not found</h3>
        <p className="mb-4">{error || "The product you're looking for doesn't exist."}</p>
        <Link to="/" className="text-primary font-semibold hover:underline bg-white px-4 py-2 rounded-lg inline-block shadow-sm">
          Return to Home
        </Link>
      </div>
    );
  }

  const inCart = isInCart(product.id);

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-8 font-medium bg-white px-4 py-2 rounded-full shadow-sm hover:shadow active:scale-95">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)]">
        <div className="md:w-1/2 p-8 lg:p-16 flex items-center justify-center bg-slate-50/50">
          <div className="relative w-full pb-[100%] bg-white rounded-[2rem] shadow-inner p-8 border border-white">
            <img
              src={product.image}
              alt={product.title}
              className="absolute inset-0 w-full h-full object-contain mix-blend-multiply p-8 hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="md:w-1/2 p-8 lg:p-12 xl:p-16 flex flex-col justify-center bg-white">
          <div className="mb-6 flex flex-wrap gap-3 items-center">
            <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/5 px-3 py-1.5 rounded-full border border-primary/10">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-sm bg-amber-50 text-amber-600 px-3 py-1.5 rounded-full border border-amber-100 font-medium">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{product.rating?.rate}</span>
              <span className="text-amber-500/70">({product.rating?.count} reviews)</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-[1.15] tracking-tight">{product.title}</h1>
          <div className="text-4xl font-black text-slate-900 mb-8 flex items-end gap-2">
            ₹{product.price.toFixed(2)}
            <span className="text-base font-normal text-slate-400 mb-1 line-through">₹{(product.price * 1.3).toFixed(2)}</span>
          </div>

          <p className="text-slate-600 text-lg leading-relaxed mb-10 pb-10 border-b border-slate-100">{product.description}</p>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            {inCart ? (
              <button
                onClick={() => removeFromCart(product.id)}
                className="flex-1 bg-red-50 border-2 border-red-100 text-red-600 hover:bg-red-100 hover:border-red-200 font-bold py-4 px-8 rounded-xl transition-all duration-200 active:scale-[0.98] flex justify-center items-center gap-2 text-lg"
              >
                Remove from Cart
              </button>
            ) : (
              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-primary border-2 border-primary hover:bg-primary/90 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-primary/30 transition-all duration-200 hover:-translate-y-1 active:scale-[0.98] flex justify-center items-center gap-2 text-lg"
              >
                <ShoppingCart className="w-6 h-6" /> Add to Cart
              </button>
            )}

            {inCart && (
              <Link
                to="/cart"
                className="sm:w-auto bg-slate-900 border-2 border-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-slate-900/20 transition-all duration-200 hover:-translate-y-1 active:scale-[0.98] flex justify-center items-center gap-2 text-lg"
              >
                <CheckCircle className="w-6 h-6" /> View Cart
              </Link>
            )}
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm font-medium text-slate-500">
            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-lg"><span className="w-2 h-2 rounded-full bg-green-500"></span> In Stock</div>
            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-lg"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Fast Delivery</div>
            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-lg hidden sm:flex"><span className="w-2 h-2 rounded-full bg-orange-500"></span> Free Returns</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
