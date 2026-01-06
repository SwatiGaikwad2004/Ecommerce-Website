import React, { useContext } from "react";
import AppContext from "../Context/Context";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, moveToCart } = useContext(AppContext);

  if (wishlist.length === 0) {
    return <h2 style={{ textAlign: "center", marginTop: "3rem" }}>❤️ Your wishlist is empty</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>My Wishlist ❤️</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "30px",
          justifyItems: "center",
        }}
      >
        {wishlist.map((product) => (
          <div
            key={product.id}
            style={{
              width: "18cm",
              boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
              borderRadius: "12px",
              padding: "15px",
              backgroundColor: "#fff",
            }}
          >
            <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <img
                src={product.imageUrl}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "10cm",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h3 style={{ marginTop: "10px" }}>{product.name}</h3>
              <p style={{ color: "#666" }}>₹{product.price}</p>
            </Link>

            <div style={{ marginTop: "10px", display: "flex", justifyContent: "space-between" }}>
              <button
                onClick={() => moveToCart(product.id)}
                style={{
                  backgroundColor: "green",
                  color: "#fff",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Move to Cart 🛒
              </button>
              <button
                onClick={() => removeFromWishlist(product.id)}
                style={{
                  backgroundColor: "red",
                  color: "#fff",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Remove ❌
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
