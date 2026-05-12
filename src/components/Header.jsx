import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSearch } from "../redux/cartSlice";

function Header() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  return (
    <header className="header">
      <Link to="/">
        <h2>ShoppyGlobe</h2>
      </Link>

      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      <Link to="/cart">
        Cart (
{
  cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  )
}
)
      </Link>
    </header>
  );
}

export default Header;