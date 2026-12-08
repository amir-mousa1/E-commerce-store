import { useEffect, useState } from "react";

export default function Cart() {

  const [cart, setCart] = useState([]);

  useEffect(() => {
    loadCart();
  }, []);

  function loadCart() {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(items);
  }

  function increase(id) {
    let items = [...cart];

    let product = items.find((item) => item.id === id);

    product.quantity++;

    setCart(items);

    localStorage.setItem("cart", JSON.stringify(items));
  }

  function decrease(id) {
    let items = [...cart];

    let product = items.find((item) => item.id === id);

    if (product.quantity > 1) {
      product.quantity--;
    }

    setCart(items);

    localStorage.setItem("cart", JSON.stringify(items));
  }

  function deleteProduct(id) {
    let items = cart.filter((item) => item.id !== id);

    setCart(items);

    localStorage.setItem("cart", JSON.stringify(items));
  }

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
  });

  return (
    <div className="container mt-5">

      <h2 className="mb-4">Shopping Cart</h2>

      {
        cart.length === 0 ?

          <h3>Your Cart Is Empty 😢</h3>

          :

          <>
            <table className="table table-bordered text-center">

              <thead>

                <tr>

                  <th>Image</th>

                  <th>Title</th>

                  <th>Price</th>

                  <th>Quantity</th>

                  <th>Total</th>

                  <th>Delete</th>

                </tr>

              </thead>

              <tbody>

                {
                  cart.map((product) => (

                    <tr key={product.id}>

                      <td>
                        <img
                          src={product.thumbnail}
                          width="80"
                        />
                      </td>

                      <td>{product.title}</td>

                      <td>${product.price}</td>

                      <td>

                        <button
                          className="btn btn-danger me-2"
                          onClick={() => decrease(product.id)}
                        >
                          -
                        </button>

                        {product.quantity}

                        <button
                          className="btn btn-success ms-2"
                          onClick={() => increase(product.id)}
                        >
                          +
                        </button>

                      </td>

                      <td>
                        ${product.price * product.quantity}
                      </td>

                      <td>

                        <button
                          className="btn btn-dark"
                          onClick={() => deleteProduct(product.id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))
                }

              </tbody>

            </table>

            <h3 className="text-end">
              Total : ${total}
            </h3>

          </>

      }

    </div>
  );
}