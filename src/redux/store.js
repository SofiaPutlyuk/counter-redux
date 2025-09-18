import {createStore} from "redux"
const initialState = {
    amount: 0
}
// const initialState = 0
const reducer = (state = initialState , action) => {
    // switch(action.type){
    //     case "INCREMENT":
    //         return {...state , amount:state.amount + 1}
    //     case "DECREMENT":
    //         return {...state , amount: state.amount -1}
    //     default:
    //         return state
    // }
    if(action.type === "plus"){
        // state.amount = state.amount + action.payload Так працювати не буде , бо стейт це об'єкт
        // state = state + action.payload Так працювати буде , тому що тут число і цим способом ми можемо оновити число
        const newState = {
            ...state , amount:state.amount + action.payload
        }
        return newState;
    }else if(action.type === "minus") {
        //  state.amount = state.amount - action.payload Так працювати не буде , бо стейт це об'єкт
        // state = state - action.payload Так працювати буде , тому що тут число і цим способом ми можемо оновити число
          const newState = {
            ...state , amount:state.amount - action.payload
        }
        return newState;
    } else {
        return state;
    }
}
export const store = createStore(reducer)