import { useEffect } from "react";

const Toast = ({ message, type = "success", onClose }) => {
  // إخفاء الإشعار تلقائياً بعد 3 ثواني
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  // تحديد اللون حسب نوع الإشعار (إضافة أو حذف)
  const bgColor = type === "success" ? "bg-green-600" : "bg-red-600";

  return (
    <div className={`fixed bottom-6 left-6 ${bgColor} text-white px-6 py-3 rounded-xl shadow-xl flex items-center gap-3 z-50 animate-bounce transition-all duration-300`} dir="rtl">
      <span className="text-lg">
        {type === "success" ? "✅" : "🗑️"}
      </span>
      <span className="font-semibold">{message}</span>
    </div>
  );
};

export default Toast;