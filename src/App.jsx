import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./assets/components/HomePage.jsx"
import './App.css'
import WhoAreWe from "./assets/components/WhoAreWe.jsx";
import Products from "./assets/components/Products.jsx";
import ProductDetails from "./assets/components/ProductDetails.jsx"
import GeneralLayout from "./assets/components/GeneralLayout.jsx";

function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route element={<GeneralLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products">
            <Route index element={<Products />} />
            <Route path=":id" element={<ProductDetails />} />
          </Route>
          <Route path="/whoarewe" element={<WhoAreWe />} />
        </Route>
      </Routes>
    </BrowserRouter>

  );
}

export default App