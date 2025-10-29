import {configureStore}from "@reduxjs/toolkit"
import itemslice from "./itemslice"
import fetchstatusslice from "./fetchStatusSlice"
import bagslice from "./bagslice"



const myntrastore =configureStore({
    reducer:{
        items:itemslice.reducer,
        fetchstatus:fetchstatusslice.reducer,
        bag:bagslice.reducer
    }
})

export default myntrastore

