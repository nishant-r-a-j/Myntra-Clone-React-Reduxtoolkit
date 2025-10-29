import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { itemsactions } from "../store/itemslice";
import { fetchstatusaction } from "../store/fetchStatusSlice";

function Fetchitem(){
   const fetchstatus= useSelector(store=>store.fetchstatus);
    const dispatch=useDispatch();

useEffect(() => {
    if(fetchstatus.fetchdone)return;
const controller = new AbortController();
const signal = controller.signal; 
dispatch(fetchstatusaction.markfetchingstarted())
fetch("http://localhost:8080/items", { signal })
.then((res) => res.json())
.then(({items}) => {
    dispatch(fetchstatusaction.markfetchdone());
    dispatch(fetchstatusaction.markfetchingdone());
    dispatch(itemsactions.addInitialitems(items[0]));
});

return () => {
controller.abort();
};
},[fetchstatus]);


    return <>
       
    </>
}
export default Fetchitem