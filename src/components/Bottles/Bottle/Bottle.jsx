import React from "react";
import './Bottle.css'

const Bottle = ({ bottle }) => {
  const { name, price, img } = bottle;
  return (
    <div className="bottle">
      <img src={img} alt="" />
      <h4>{name}</h4>
      <h5>{price}</h5>
    </div>
  );
};

export default Bottle;
