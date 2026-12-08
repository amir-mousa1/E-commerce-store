import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";


export default function ProductDetails() {

    const[product,setProduct]=useState({});
    const {id}=useParams();

    useEffect(() => {
    getProduct();
}, []);

    async function getProduct() {
    try {
        const response = await axios.get(
            `https://dummyjson.com/products/${id}`
        );

        setProduct(response.data);

    } catch (error) {
        console.log(error);
    }
}



return (
    <div className="container mt-5">

        <div className="row align-items-center">

            <div className="col-md-6">

                <img
                    src={product.thumbnail}
                    className="img-fluid"
                    alt={product.title}
                />

            </div>

            <div className="col-md-6">

                <h2>{product.title}</h2>

                <p>{product.description}</p>

                <h4 className="text-success">
                    ${product.price}
                </h4>

                <p>
                    ⭐ {product.rating}
                </p>

                <p>
                    Brand :
                    <strong> {product.brand}</strong>
                </p>

                <p>
                    Category :
                    <strong> {product.category}</strong>
                </p>

                <button className="btn btn-warning">
                    Add To Cart
                </button>

            </div>

        </div>

    </div>
);

   
}