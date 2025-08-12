import React from "react";
import "./Bottle.css";

const Bottle = ({ bottle, handleAddToCart }) => {
  const { name, price, img } = bottle;
  return (
    <div className="bottle">
      <img src={img} alt="" />
      <h4>{name}</h4>
      <h5>{price}</h5>
      <button onClick={() => handleAddToCart(bottle)}>Add to cart</button>
    </div>
  );
};

export default Bottle;
