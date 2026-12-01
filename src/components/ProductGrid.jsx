import { useState } from "react";
import ProductCard from "./ProductCard";

const ProductGrid = ({ onAddToCart, products,error }) => {
  const [searchTerm, setSearchterm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  if(error){
    return(
      <div className="text-center py-20 bg-red-50 dark:bg-gray-800 rounded-xl border border-red-200 dark:border-red-900 my-6">
        <p className="text-xl text-red-600 dark:text-red-400 font-bold">حدث خطأ : {error}</p>
      </div>
    )
  }

  const filterProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLocaleLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.price === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto" dir="rtl">
      <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <div className="w-full md:w-1/2 relative">
          <input
            type="text"
            placeholder="ابحث عن منتج"
            onChange={(e) => setSearchterm(e.target.value)}
            value={searchTerm}
            className="w-full p-3 pr-10 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <span className="absolute right-3 top-3.5 text-gray-400">🔍</span>
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-lg font-semibold transition ${selectedCategory === "all" ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"}`}
          >
            الكل
          </button>
        </div>
      </div>
      {filterProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300">
          <p className="text-xl">
            عذرا لم نجد منتج مطابق ل {searchTerm}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {filterProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGrid;