import React from "react";
import { useStateValue } from "./StateProvider";
import "./Checkout.css";

function Checkout() {
  const [{ basket }, dispatch] = useStateValue();

  const removeFromBasket = (index) => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      index: index
    });
  };

  const increaseQuantity = (index) => {
    dispatch({
      type: "INCREASE_QUANTITY",
      index: index
    });
  };

  const decreaseQuantity = (index) => {
    dispatch({
      type: "DECREASE_QUANTITY",
      index: index
    });
  };

  const handleQuantityChange = (index, value) => {
  dispatch({
    type: "SET_QUANTITY",
    index: index,
    quantity: Math.max(1, value)
    });
  };
  
  
  const totalCost = basket.reduce((total, item) => {
  const price = parseFloat(item.price.replace('€', '')) || 0;
  const quantity = item.quantity || 1;
  return total + price * quantity;
  }, 0);



  return (
    <div className="checkout">
      <h1>Your Basket</h1>

      {basket.length === 0 ? (
        <p>Your basket is empty</p>
      ) : (
        <div className="checkout__items">
          {basket.map((item, index) => (
            <div key={index} className="checkout__item">
              <img src={item.img} alt={item.title} className="checkout__itemImage"/>
              <div className="checkout__itemInfo">
                <p className="checkout__itemTitle">{item.title}</p>
                <div className="quantity-controls">
                  <button onClick={() => decreaseQuantity(index)}>-</button>
                  <input 
                    type="number" 
                    min="1" 
                    value={item.quantity || 1} 
                    onChange={(e) => handleQuantityChange(index, parseInt(e.target.value) || 1)} 
                  />
                  <button onClick={() => increaseQuantity(index)}>+</button>
                </div>
                <p className="checkout__itemPrice">€{(parseFloat(item.price.replace('€', '')) * (item.quantity || 1)).toFixed(2)}</p>
                <p className="checkout__itemRating">{item.rating}</p>
                <button onClick={() => removeFromBasket(index)}>
                  Remove from Basket
                </button>
              </div>
            </div>
          ))}
            {basket.length > 0 && (
            <div className="checkout__total">
              <h2>Total: €{totalCost.toFixed(2)}</h2>
              <button>Proceed to Checkout</button>
            </div>
            )}
        </div>
      )}
    </div>
  );
}

export default Checkout;
