import {useState, useEffect} from 'react';
import Shimmer from './Shimmer';
import { useParams } from 'react-router-dom';
import { MENU_API } from '../utils/constants';
import useRestaurantMenu from '../utils/useRestaurantMenu';
import RestaurantCategory from './RestaurantCategory';

const RestaurantMenu = () => {

    // const [resInfo, setResInfo] = useState(null);

    const { resId } = useParams();
    const resInfo = useRestaurantMenu(resId); 

    const [showIndex, setShowIndex] = useState(0);

const {name, cuisines, costForTwoMessage} = resInfo?.cards[2]?.card?.card?.info ?? {};


const itemCards = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card?.itemCards;

const MENU_TYPE="type.googleapis.com/swiggy.presentation.food.v2.ItemCategory";
const categories=resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(c => c.card?.card?.["@type"] === MENU_TYPE);

console.log('categories', categories);



    return( resInfo===null ?  (<Shimmer /> ) : (
        <div className="text-center">
            <h1 className="font-bold my-6 text-2xl">{name}</h1>
            <p className='text-lg font-bold'>{cuisines.join(",")} - {costForTwoMessage} </p>
            {categories
  .map((category) => (
    <RestaurantCategory data={category?.card?.card}/>
  ))}
        </div>)
    )
}

export default RestaurantMenu;