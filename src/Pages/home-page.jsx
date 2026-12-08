import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/product-card";

export default function Home() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      const response = await axios.get(
        "https://dummyjson.com/products"
      );

      setProducts(response.data.products);

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="container mt-5">

      <div className="row">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </div>
  );
}