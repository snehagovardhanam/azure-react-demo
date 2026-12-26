import { CDN_URL } from "../utils/constants";
import {useContext} from 'react';
import UserContext from "../utils/UserContext";


const RestaurantCard = ({resData}) => {

  const { name, avgRating, cuisines, costForTwo, cloudinaryImageId } = resData.info;
  const { deliveryTime } = resData.info.sla
  const {loggedInUser} = useContext(UserContext);

return (
    <div className="m-4 p-4 w-[250px] rounded-lg bg-gray-50 hover:bg-gray-400">
    <img className="rounded-lg" alt="All food available" src={CDN_URL+ cloudinaryImageId} />
       <h3 className="font-bold py-2 text-lg">{name}</h3>
       <h4>{cuisines.join(",")}</h4>
       <h4>{avgRating}</h4>
       <h4>{costForTwo}</h4>
      <h4>{deliveryTime} mins</h4>
      <h4>{loggedInUser}</h4>
    </div>
);

}


// Higher order component

export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-pink-400">Promoted</label>
        <RestaurantCard {...props}/>
      </div>
    )
  }
}

export default RestaurantCard;