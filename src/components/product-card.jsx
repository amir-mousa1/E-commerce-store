import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {

  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added Successfully");
  }

  return (
    <div className="col-md-3 mb-4">

      <Card className="h-100 shadow">

        <Card.Img
          variant="top"
          src={product.thumbnail}
          style={{ height: "220px", objectFit: "cover" }}
        />

        <Card.Body className="d-flex flex-column">

          <Card.Title>{product.title}</Card.Title>

          <Card.Text className="text-success fw-bold">
            ${product.price}
          </Card.Text>

          <Card.Text>
            ⭐ {product.rating}
          </Card.Text>

          <div className="mt-auto">

            <Link
              to={`/product/${product.id}`}
              className="btn btn-primary w-100 mb-2"
            >
              Details
            </Link>

            <Button
              variant="warning"
              className="w-100"
              onClick={() => addToCart(product)}
            >
              Add To Cart
            </Button>

          </div>

        </Card.Body>

      </Card>

    </div>
  );
}