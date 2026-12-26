import { useSelector, useDispatch } from "react-redux";
import {clearCart} from '../utils/cartSlice';
import ItemList from "./ItemList";

const Cart = () => {

    const cartItems = useSelector((store) => store.cart.items);
    const dispatch = useDispatch()
    const handleClearCart = () => {
        dispatch(clearCart());    }
    return (
        <div className="text-center m-4 p-4">
            <h1 className="text-2xl font-bold">Cart</h1>
            <button className= "bg-black rounded-md text-red-400" onClick={()=> handleClearCart()}>Clear Cart</button>
            {cartItems?.length === 0 && <h1> Your cart is empty </h1>}
            <div className="w-6/12 m-auto">
                <ItemList items={cartItems} />
            </div>
        </div>
    )
}

export default Cart;