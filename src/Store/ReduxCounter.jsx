import { useSelector, useDispatch } from "react-redux";
import { increament, decrement, reset } from "./ReduxCounterSlice";
function ReduxCounter() {
    const value = useSelector((upendra) => upendra.ReduxCounter.count)
    const dispatch = useDispatch();
    function IncreamentBtn() {
        dispatch(increament())

    }
    const DecrementBtn = () => {
        if (value > 0) {
            dispatch(decrement())

        } else {
            console.log("Counter cannot be zero");
        }
    }
    const ResetBtn = () => {
        dispatch(reset())
    }
    return (
        <>
            <h1>Redux Counter</h1>
               {value}
           <div>
             <button  style={{background:"green", paddingRight:"20px"}}onClick={IncreamentBtn}>Increament</button>
            <button style={{background:"red"}} onClick={DecrementBtn}>Decrement</button>
            <button style={{background:"blue"}} onClick={ResetBtn}>Reset</button>
           </div>
        </>
    )
}
export default ReduxCounter;