import { useSelector } from "react-redux"
import Bagitem from "../components/Bagitem"
import Bagsummary from "../components/BagSummary"

function Bag(){
 const bagitems= useSelector(sotre=>sotre.bag);
 const items= useSelector(sotre=>sotre.items);
 const finalitems=items.filter(item=>{
  const itemindex=bagitems.indexOf(item.id);
  return itemindex>=0;
 })
    return <>
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {finalitems.map(item=><Bagitem key={item.id} item={item}/>)}
        </div>
        <Bagsummary/>

      </div>
    </main>
    </>
}
export default Bag