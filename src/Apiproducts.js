import React, { useEffect, useState } from "react";

function Apiproducts() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log("error message:", error);
    }
  };
  const addToCart = (item) => {
    alert("cart added");
    setCart([...cart, item]);
  };

  return (
    <div>
      <h1
        style={{
          color: "red",
          textAlign: "center",
        }}
      >
        {" "}
        PRODUCTS{" "}
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          border: "solid",
          gap: "10px",
        }}
      >
        {products?.map((item) => (
          <div
            key={item.id}
            style={{
              gap: "10px",
              border: "solid",
            }}
          >
            <img src={item.image} alt="products" width="100" />
            <p
              style={{
                color: "red",
              }}
            >
              {item.title}
            </p>
            <p
              style={{
                color: "black",
              }}
            >
              {item.price}
            </p>
            <p
              style={{
                color: "pink",
              }}
            >
              {item.description}
            </p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
      {/* 🛒 Cart Section */}
      <h2>Cart ({cart.length})</h2>

      {cart.map((item, index) => (
        <div key={index}>
          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}
export default Apiproducts;
