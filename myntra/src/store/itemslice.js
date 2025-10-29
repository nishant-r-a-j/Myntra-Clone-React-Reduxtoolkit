import { createSlice}from "@reduxjs/toolkit"
const itemslice=createSlice({
    name:'items',
    initialState:[],
    reducers:{
        addInitialitems:(state,action)=>{
            return action.payload;
        }

    }
})

export  const itemsactions=itemslice.actions;
export default itemslice


