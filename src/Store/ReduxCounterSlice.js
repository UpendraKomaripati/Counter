import {createSlice} from"@reduxjs/toolkit"
const ReduxCounterSlice=createSlice({
    name:"Reduxcounter",
    initialState:{
        count:0
    },
    reducers:{
        increament:(state)=>{
            state.count+=1

        },
        decrement:(state)=>{
            state.count-=1

        },
        reset:(state)=>{
            state.count=0

        }
    }

})
export const{increament,decrement,reset} =ReduxCounterSlice.actions
export default ReduxCounterSlice.reducer;