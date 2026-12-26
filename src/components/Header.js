import React, {useState, useContext} from 'react';
import { LOGO_URL } from '../utils/constants';
import { Link } from 'react-router-dom';
import About from './About';
import useOnlineStatus from '../utils/useOnlineStatus';
import UserContext from '../utils/UserContext.js';
import { useSelector } from 'react-redux';
const Header = () => {

  const [btnName, setBtnName] = useState("Login");
  const onlineStatus = useOnlineStatus();

const {loggedInUser} = useContext(UserContext);

// subscribing to the store

const cartItems = useSelector((store) => store.cart.items);

  return (
    <div className='flex justify-between shadow-lg bg-pink-100 sm:bg-yellow-50 lg: bg-green-50'>
      <div className='logo-container'>
        <img className="w-56" alt="logo" src={LOGO_URL} />
      </div>
      <div className='flex items-center'>
        <ul className='flex p-4 m-4'>
          <li className='px-4'><Link to="/">Home</Link></li>
          <li className='px-4'>Online: {onlineStatus ? 'Green': 'Red'}</li>
          <li className='px-4'><Link to="/about">About</Link></li>
          <li className='px-4'><Link to="/contact">Contact Us</Link></li>
          <li className='px-4'><Link to="/grocery">Grocery</Link></li>
          <li className='px-4'>{loggedInUser}</li>
          <li className='px-4 font-bold'><Link to="/cart">Cart - ({cartItems.length} - items)</Link></li>
          <button className='login' onClick={() => btnName === "Login" ? setBtnName("Logout") : setBtnName("Login")}>{btnName}</button>
        </ul>
      </div>
    </div>
  )
}

export default Header;
