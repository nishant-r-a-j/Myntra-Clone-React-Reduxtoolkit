import { createSlice}from "@reduxjs/toolkit"
const fetchstatusslice=createSlice({
    name:'fetchstatus',
    initialState:{
        fetchdone:false, // false:'PENDING' AND ture: 'DONE'
        currentlyfetching:false
    },
    reducers:{
        markfetchdone:(state)=>{
          state.fetchdone=true;
        },
         markfetchingstarted:(state)=>{
           state.currentlyfetching=true;
        },
        markfetchingdone:(state)=>{
           state.currentlyfetching=false;
        }


    }
})

export  const fetchstatusaction=fetchstatusslice.actions;
export default fetchstatusslice


