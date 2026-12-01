import { Link } from "react-router-dom";

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-lg p-4 shadow-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 flex flex-col justify-between mt-4 transition-colors duration-300">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-contain rounded-md mb-4 cursor-pointer hover:opacity-90 transition"
        />
      </Link>
      <div className="text-center">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 hover:text-blue-500 dark:hover:text-blue-500 cursor-pointer mb-2">
            {product.title}
          </h3>
        </Link>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2 line-clamp-2">{product.description}</p>
        <span className="text-blue-600 dark:text-blue-400 font-bold text-xl">{product.price} جنيه</span>
      </div>
      <button
        onClick={() => onAddToCart(product)}
        className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
      >
        اضف الي السلة
      </button>
    </div>
  );
};

export default ProductCard;