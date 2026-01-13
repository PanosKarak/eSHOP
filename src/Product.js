import React from 'react'; 
import './Product.css';
import { useStateValue } from './StateProvider';

function Product(props) {
    const [, dispatch] = useStateValue();

    const addToBasket = () => {
        dispatch({
            type: "ADD_TO_BASKET",
            item: {
                title: props.title,
                price: props.price,
                rating: props.rating,
                img: props.img
            }
        });
    };

    return (
            <div className="product">
                <div className="product__info">
                    <p>{props.title}</p>
                    <p className="product__price">{props.price}</p>
                    <div className="product__rating"><p>{props.rating}</p></div>
                </div>
                <img src={props.img} alt="product"/>
                <button onClick={addToBasket}>Add to Basket</button>
            </div>
    )
}

export default Product;
