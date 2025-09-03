import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Products from "./Products";
import ProductDetails from "./ProductDetails";

function App() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        console.log("✅ Categories Fetched:", data);
        setCategories(data); // Array of objects {slug, name, url}
      })
      .catch((err) => console.error("❌ Fetch Error:", err));
  }, []);

  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar categories={categories} />
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route
              path="/"
              element={<h2>Welcome! Choose a category from sidebar.</h2>}
            />
            <Route path="/category/:categoryName" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
