import { useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../redux/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} />

      <div>
        <h3>{item.title}</h3>
        <p>${item.price}</p>

        <button onClick={() => dispatch(decreaseQty(item.id))}>
          -
        </button>

        <span>{item.quantity}</span>

        <button onClick={() => dispatch(increaseQty(item.id))}>
          +
        </button>

        <button onClick={() => dispatch(removeFromCart(item.id))}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;