import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProductDetails from "./pages/ProductDetails";
import CategoryPage from "./pages/CategoryPage";
import ThankYou from "./pages/ThankYou";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useRef } from "react";
import CartPage from "./pages/CartPage";

function App() {
  const heroRef = useRef(null);

  const scrollToHero = () => {
    heroRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <BrowserRouter>
      <Header onShopClick={scrollToHero} />
      <Routes>
        <Route path="/" element={<HomePage heroRef={heroRef} />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/category" element={<CategoryPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
