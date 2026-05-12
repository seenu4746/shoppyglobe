import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleOrder = () => {
    alert("Order placed");

    dispatch(clearCart());

    navigate("/");
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>

      <input type="text" placeholder="Enter Name" />
      <input type="email" placeholder="Enter Email" />
      <input type="text" placeholder="Enter Address" />

      <h3>Order Summary</h3>

      {cartItems.map((item) => (
        <p key={item.id}>
          {item.title} x {item.quantity}
        </p>
      ))}

      <button onClick={handleOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;