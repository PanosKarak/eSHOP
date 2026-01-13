export const initialState = {
  basket: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_BASKET":
      return {
        ...state,
        basket: [...state.basket, action.item],
      };

    case "REMOVE_FROM_BASKET":
      return {
        ...state,
        basket: state.basket.filter((item, index) => index !== action.index),
      };

    case "INCREASE_QUANTITY":
      const increasedBasket = [...state.basket];
      increasedBasket[action.index].quantity =
        (increasedBasket[action.index].quantity || 1) + 1;
      return { ...state, basket: increasedBasket };

    case "DECREASE_QUANTITY":
      const decreasedBasket = [...state.basket];
      if ((decreasedBasket[action.index].quantity || 1) > 1) {
        decreasedBasket[action.index].quantity -= 1;
      } else {
        // Αν φτάσει 0, αφαιρείται από το καλάθι
        decreasedBasket.splice(action.index, 1);
      }
      return { ...state, basket: decreasedBasket };

    case "SET_QUANTITY":
      const updatedBasket = state.basket.map((item, i) =>
        i === action.index
          ? { ...item, quantity: Math.max(1, action.quantity) } // πάντα τουλάχιστον 1
          : item
      );
      return { ...state, basket: updatedBasket };

    default:
      return state;
  }
};

export default reducer;
