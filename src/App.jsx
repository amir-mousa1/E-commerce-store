import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./Pages/home-page";
import ProductDetails from "./Pages/productDetails";
import Cart from "./Pages/cart";
import NotFound from "./Pages/NotFound";

function App() {

    return (

        <BrowserRouter>

            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="*" element={<NotFound />} />
            </Routes>

        </BrowserRouter>

    );
}

export default App;