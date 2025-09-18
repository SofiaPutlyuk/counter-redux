import { useSelector , useDispatch } from "react-redux"
// import { increment , decrement } from "../redux/action"
export const Balance = () => {
    const valueAmount = useSelector(state => state)
    const dispatch = useDispatch()
    return (
        <div>
            <p>Amount : {valueAmount} </p>
            <button onClick={() => dispatch({type:"plus" , payload: 1})}>+</button>
            <button onClick={() => dispatch({type:"minus" , payload:1})}>-</button>
        </div>
    )
}