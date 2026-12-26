import Shimmer from './Shimmer';
import { useParams } from 'react-router-dom';
import useRestaurantMenu from '../utils/useRestaurantMenu';
import RestaurantCategory from './RestaurantCategory';

const RestaurantMenu = () => {

    // const [resInfo, setResInfo] = useState(null);

    const { resId } = useParams();
    const resInfo = useRestaurantMenu(resId); 

const {name, cuisines, costForTwoMessage} = resInfo?.cards[2]?.card?.card?.info ?? {};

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