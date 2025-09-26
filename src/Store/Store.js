import { configureStore } from "@reduxjs/toolkit";
import ReduxCounterReducer from "./ReduxCounterSlice";
import ReduxCounterSlice, { increament,decrement,reset } from "./ReduxCounterSlice";
const store=configureStore({
  name:"store",
  reducer:{
    ReduxCounter:ReduxCounterReducer
    
  }
})
export default store;