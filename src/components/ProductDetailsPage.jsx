import { useParams, Link } from "react-router-dom";


const ProductDetailsPage = ({ onAddToCart, products }) => {
  // بنجلب الـ id بتاع المنتج من الـ URL (المسار الديناميكي)
  const { id } = useParams();

  // بنبحث عن المنتج جوه قائمة المنتجات باستخدام الـ id
  const product = products.find((p) => p.id.toString() === id);

  // لو المنتج مش موجود (رابط غلط)
  if (!product) {
    return (
      <div className="text-center py-20" dir="rtl">
        عذراً، هذا المنتج غير موجود! ❌
        <br />
        <Link to="/" className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg">
          العودة للرئيسية
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto dark:bg-gray-900 dark:text-gray-100" dir="rtl">
      {/* زر العودة */}
      <Link to="/" className="text-blue-600 hover:text-red-600 transition duration-200 mb-6 inline-block font-semibold">
        ← العودة لقائمة المنتجات
      </Link>

      <div className="bg-white rounded-xl shadow-lg border border-gray-200 dark:bg-gray-900 dark:text-gray-100 overflow-hidden md:flex gap-8 p-6">
        {/* صورة المنتج */}
        <div className="md:w-1/2 flex justify-center items-center bg-gray-50 p-4 rounded-lg">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-80 object-contain rounded-lg"
          />
        </div>

        {/* تفاصيل المنتج */}
        <div className="md:w-1/2 flex flex-col justify-between mt-6 md:mt-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3">{product.title}</h1>
            <p className="text-2xl font-bold text-green-600 mb-4">{product.price} جنيه</p>
            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description || "هذا المنتج عالي الجودة ومناسب لاحتياجاتك اليومية، مصمم بأفضل المعايير لتوفير أقصى درجات الراحة والكفاءة."}
            </p>
          </div>

          {/* زر إضافة للسلة */}
          <button
            onClick={() => onAddToCart(product)}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-blue-700 transition duration-200 shadow-md"
          >
            إضافة إلى السلة 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;