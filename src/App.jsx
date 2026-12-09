import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";

// Importer alle dine sider
import Home from "./pages/Home";
//import Login from "./pages/Login";
//import Signup from "./pages/Signup";
//import Categories from "./pages/Categories";
//import Products from "./pages/Products";
//import Configure from "./pages/Configure";
//import Cart from "./pages/Cart";
import About from "./pages/About";
import Support from "./pages/Support";
import Shipping from "./pages/Shipping";

export default function App() {
  return (
    <div>
      {/* Menuen vises på ALLE sider */}
      <Navbar />

      {/* Indholdet skifter ud herunder baseret på URL'en */}
      <main style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Disse er udkommenteret indtil videre */}
          {/* <Route path="/login" element={<Login />} /> */}
          {/* <Route path="/signup" element={<Signup />} /> */}
          {/* <Route path="/categories" element={<Categories />} /> */}
          {/* <Route path="/products" element={<Products />} /> */}
          {/* <Route path="/configure/:productId" element={<Configure />} /> */}
          {/* <Route path="/cart" element={<Cart />} /> */}
          
          <Route path="/about" element={<About />} />
          <Route path="/support" element={<Support />} />
          <Route path="/shipping" element={<Shipping />} />
        </Routes>
      </main>
    </div>
  );
}