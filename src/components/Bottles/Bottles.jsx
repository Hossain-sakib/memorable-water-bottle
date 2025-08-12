import React, { useEffect, useState } from "react";
import Bottle from "./Bottle/Bottle";
import "./Bottles.css";
import { addToLS, getStoreCart } from "../../utilities/localStorage";

const Bottles = () => {
  const [bottles, setBottles] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("bottles.json")
      .then((res) => res.json())
      .then((data) => setBottles(data));
  }, []);

  useEffect(() => {
    const storedCart = getStoreCart();
    console.log(storedCart);
  }, []);

  const handleAddToCart = (bottle) => {
    const newCart = [...cart, bottle];
    setCart(newCart);
    addToLS(bottle.id);
  };

  return (
    <div>
      <h4>Cart: {cart.length}</h4>
      <h2>Bottles:{bottles.length}</h2>
      <div className="bottle-container">
        {bottles.map((bottle) => (
          <Bottle bottle={bottle} handleAddToCart={handleAddToCart}></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
