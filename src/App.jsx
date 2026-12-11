import { useEffect, useState } from "react";
import { Routes, Route, data } from "react-router-dom";
import "./App.css";
import ProductGrid from "./components/ProductGrid";
import Header from "./components/Header";
import CartPage from "./components/CartPage";
import { Link } from "react-router-dom";
import CheckoutPage from "./components/CheckoutPage";
import ProductDetailsPage from "./components/ProductDetailsPage";
import Toast from "./components/Toast";

const App = () => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("my_store_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [toast, setToast] = useState(null);

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=30");
        if (!res.ok) {
          throw new Error("لا يوجد بيانات لعرضها");
        }
        const data = await res.json();
        setProducts(data.products.map((p)=>({
          ...p,image: p.thumbnail})));
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    localStorage.setItem("my_store_cart", JSON.stringify(cart));
  }, [cart]);

  const onAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    const productName = product?.name || "المنتج";
    setToast({ message: `تم اضافة ${product.title} بنجاح`, type: "success" });
  };

  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const deleteFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    setToast({ message: `تم حذف المنتج بنجاح`, type: "error" });
  };

  if(isLoading){
    return <div className="text-center py-20 text-xl">جاري حميل البيانات ... 🔄️</div>
  }
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <Header cart={cart} />

      <Routes>
        <Route
          path="/"
          element={
            <ProductGrid
              error={error}
              products={products}
              onAddToCart={onAddToCart}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              setToast={setToast}
              decreaseQuantity={decreaseQuantity}
              increaseQuantity={increaseQuantity}
              deleteFromCart={deleteFromCart}
            />
          }
        />
        <Route
          path="/checkout"
          element={<CheckoutPage cart={cart} setCart={setCart} />}
        />
        <Route
          path="/product/:id"
          element={<ProductDetailsPage products={products} onAddToCart={onAddToCart} />}
        />
      </Routes>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default App;
