import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart, disabled }) {
  return (
    
    <Link to={`/products/${product.id}`}>
      <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition">
        <h3 className="text-sm font-semibold line-clamp-2 mb-2">
          {product.title}
        </h3>

        <p className="text-lg font-bold text-gray-900 mb-4">
          ${product.price}
        </p>

        <button disabled={disabled} onClick={() => onAddToCart(product)} className={`mt-auto py-2 rounded-lg font-medium transition
      ${disabled
        ? "bg-gray-300 cursor-not-allowed"
        : "bg-black text-white hover:bg-gray-800"}
    `}>
           {disabled ? "Added" : "Add to Cart"}
        </button>
      </div>
    </Link>
   
    
  );
}

export default ProductCard;
