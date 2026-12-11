import { Link } from "react-router-dom";

const CartPage = ({
  cart,
  increaseQuantity,
  decreaseQuantity,
  deleteFromCart,
}) => {
  const totalPrice = cart.reduce((total, item) => {
    const cleanPrice = Number(String(item.price).replace(/[^\d.]/g, "")) || 0;
    return total + cleanPrice * item.quantity;
  }, 0);

  return (
    <div className="p-6 max-w-4xl mx-auto" dir="rtl">
      <h1 className="text-2xl mb-6 font-bold text-gray-800 dark:text-gray-100 text-center">
        سلة التسوق
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">السلة فارغة حاليا</p>
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            الرجوع الي التسوق
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {/* صندوق السعر الإجمالي */}
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg flex justify-between items-center border border-gray-200 dark:border-gray-700">
            <span className="text-xl font-bold text-gray-800 dark:text-gray-100">
              السعر الإجمالي:
            </span>
            <span className="text-2xl font-bold text-green-600 dark:text-green-400">
              {totalPrice.toLocaleString()} جنيه
            </span>
          </div>
          <Link
            to="/checkout"
            className="block text-center w-full bg-green-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition duration-200 shadow-md"
          >
            إتمام الشراء
          </Link>

          {/* قائمة المنتجات */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-300"
            >
              <div className="flex items-center space-x-4 space-x-reverse">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 rounded object-contain bg-white p-1"
                />
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">{item.title}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-bold mt-1">
                    {item.price} جنيه
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 w-8 h-8 font-bold rounded text-xl flex items-center justify-center transition"
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>
                <span className="bg-blue-600 text-white w-7 h-7 rounded flex items-center justify-center font-bold">
                  {item.quantity}
                </span>
                <button
                  className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 w-8 h-8 font-bold rounded text-xl flex items-center justify-center transition"
                  onClick={() => decreaseQuantity(item.id)}
                >
                  -
                </button>
                <button
                  className="bg-red-600 text-white hover:bg-red-700 px-4 py-1.5 rounded text-sm font-semibold transition"
                  onClick={() => deleteFromCart(item.id)}
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CartPage;