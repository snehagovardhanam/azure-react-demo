import React , {lazy, Suspense} from 'react';
import Header from './components/Header';
import Body from './components/Body';
import About from "./components/About";
import Contactus from "./components/Contactus";
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';
import Cart from './components/Cart';
import { Provider } from 'react-redux';
// import './App.css';
import { createBrowserRouter, Outlet } from "react-router-dom";
import appStore from './utils/appStore';


 /**
      *Header 
      - Logo
      - Nav Items
      *Body
      -Search
      - RestaurantContainer
      - RestaurantCard
      *Footer
      - Copyright
      - Links
      - Address
      -Contact

      
       */


const Grocery = lazy(() => import('./components/Grocery'));

const RestaurantCard = () => {
  return (
    <div className='res-card'>
      <img className="res-logo" alt="food" src="https://media-assets.swiggy.com/swiggy/image/upload/RX_THUMBNAIL/IMAGES/VENDOR/2025/6/17/6def0f0f-9e6c-45c0-b5e6-05af750f27b5_795906.JPG" />
       <h3>Meghana Foods</h3>
       <h4>Biryani, North Indian, Asian</h4>
       <h4>4.4 stars</h4>
      <h4>38 minutes</h4>
    </div>
  )
}


function App() {
  return (
    <Provider store={appStore}>
    <div className="app">
     <Header />
     <Outlet />
    </div>
    </Provider>
  );
}


export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />
      },
      {
        path: "/contact",
        element: <Contactus />
      },
      {
        path: "/restaurant/:resId",
        element: <RestaurantMenu />
      },
      {
        path: "/grocery",
        element: <Suspense fallback={<h1>LOading....</h1>}><Grocery /></Suspense>
      },
      {
        path: "/cart",
        element: <Cart />
      }
    ],
        errorElement: <Error />,
  },
]);

export default App;

