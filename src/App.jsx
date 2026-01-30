import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./assets/components/HomePage.jsx"
import './App.css'
import WhoAreWe from "./assets/components/WhoAreWe.jsx";
import Products from "./assets/components/Products.jsx";
import ProductDetails from "./assets/components/ProductDetails.jsx"

function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/whoarewe" element={<WhoAreWe />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App