import { useDispatch, useSelector } from "react-redux"
import { bagactions } from "../store/bagslice";
import { IoAddCircleOutline } from "react-icons/io5";
import { MdDelete } from "react-icons/md";

function Homeitem({item}){
    const dispatch=useDispatch();
   const bagitems= useSelector(store=>store.bag);
   const elementfound=bagitems.indexOf(item.id)>=0;
    const handleAddtobag=()=>{
        dispatch(bagactions.addtobag(item.id));
    }
    const handleremove=()=>{
        dispatch(bagactions.removefrombag(item.id));
    }
    return <>
        <div className="item-container">
      <img className="item-image" src={item.image} alt="item image"/>
      <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
      {elementfound ? 
      <button type="button" className="btn btn-add-bag btn-danger" onClick={handleremove}><MdDelete /> Remove from bag</button>
        : 
         <button type="button" className="btn btn-add-bag btn-success" onClick={handleAddtobag}><IoAddCircleOutline /> Add to Bag</button>
         }
     
     
    </div>
    </>
}
export default Homeitem