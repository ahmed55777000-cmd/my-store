import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const CheckoutPage = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "cash",
  });

  const totalPrice = cart.reduce((total, item) => {
    const cleanPrice = Number(String(item.price).replace(/[^\d.]/g, "")) || 0;
    return total + cleanPrice * item.quantity;
  }, 0);

  const handelChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("سلة التسوق فارغة!");
      return;
    }

    alert(`تم تأكيد طلبك بنجاح يا ${formData.name}! سيتم التوصيل في أقرب وقت. 🚀`);
    setCart([]);
    navigate("/");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto" dir="rtl">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100 text-center">
        إتمام طلب الشراء
      </h1>
      {cart.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            لا توجد منتجات لاتمام الطلب
          </p>
          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            العودة للتسوق
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 space-y-6 transition-colors duration-300"
        >
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              الاسم كامل
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handelChange}
              placeholder="ادخل اسمك الكريم"
              className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              رقم الهاتف
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handelChange}
              placeholder="010xxxxxxxx"
              className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              عنوان التوصيل
            </label>
            <textarea
              name="address"
              required
              value={formData.address}
              onChange={handelChange}
              placeholder="المدينة، الشارع، رقم الحارة أو العمارة..."
              className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:border-blue-500"
              rows="3"
            ></textarea>
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              طريقة الدفع
            </label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handelChange}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="cash">الدفع عند الاستلام (كاش)</option>
              <option value="card">بطاقة ائتمان (قريبا)</option>
            </select>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg flex justify-between items-center border border-gray-200 dark:border-gray-700">
            <span className="font-bold text-gray-800 dark:text-gray-200">إجمالي المبلغ المطلوب:</span>
            <span className="text-2xl font-bold text-green-600 dark:text-green-400">{totalPrice.toLocaleString()} جنيه</span>
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition duration-200 shadow-md"
          >
            تأكيد الطلب الآن
          </button>
        </form>
      )}
    </div>
  );
};

export default CheckoutPage;