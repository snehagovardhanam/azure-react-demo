
import resList from '../utils/mockData';
import Shimmer from './Shimmer';
import { useEffect, useState } from 'react';
import RestaurantCard, {withPromotedLabel} from './RestaurantCard';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';

const Body = () => {

  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

  useEffect(() => {
    fetchData();
  },[]);

  const fetchData = async () => {
      const data = await fetch("https://namastedev.com/api/v1/listRestaurants");
      const json = await data.json();
      const restaurantData = json.data.data.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
      setListOfRestaurants(restaurantData);
      setFilteredRestaurants(restaurantData);
  }

  const onlineStatus = useOnlineStatus();


if(onlineStatus === false) return <h1> Check your internet connection!!!</h1>

  if(listOfRestaurants?.length === 0){
    return <Shimmer />
  }


  return (
    <div className="body">
      <div className="filter flex">
        <div className='search-box m-4 p-4'>
        <input className='border border-solid border-black' value={searchText} onChange={(e) => setSearchText(e.target.value)}/>
        <button className='search-btn px-4 py-2 bg-green-100 m-4 rounded-lg' 
        onClick={() => {
          const filteredRestaurants = listOfRestaurants.filter((res) => res.info.name.toLowerCase().includes(searchText.toLowerCase()) )
          setFilteredRestaurants(filteredRestaurants);
        }
        }>
          Search
        </button>
        </div>
        <div className='search-box m-4 p-4 flex items-center'>
        <button className='filter-btn px-4 py-2 bg-gray-100 rounded-lg' onClick={() => {
          const filteredList = listOfRestaurants.filter((res) => res.info.avgRating > 4.5);
          setFilteredRestaurants(filteredList);
        }}>
          Top Rated Restaurants
        </button>
        </div>
      </div>

      <div className="flex flex-wrap w-100">
        {filteredRestaurants?.map((restaurant) => (
          <Link key={restaurant.info.id} to={ `/restaurant/${restaurant.info.id}` }>
             {
              restaurant.info.areaName ? (<RestaurantCardPromoted resData={restaurant} />)
             : 
            (<RestaurantCard
            resData={restaurant}
          />)
             }
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
