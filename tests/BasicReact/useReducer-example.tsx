import React, { useReducer } from "react";

const ACTIONS = {
    INCREMENT: 'INCREMENT', 
    DECREMENT: 'DECREMENT',
    CHANGE_NAME: 'CHANGE NAME'
}
// Define the reducer function
const reducer = (state, action) => {
    switch(action.type){
        case ACTIONS.INCREMENT:
            return {count: state.count + 1}
        case ACTIONS.DECREMENT:
            return {count: state.count - 1}
        case ACTIONS.CHANGE_NAME:
            return {count: state.count, name:state.name}
        default:
            return state;   
    }
}

const Counter = () => {
    const [state, dispatch] = useReducer(reducer, {count: 0, name: 'default'})
    return (
        <div>
            <p>
                Count: {state.count}
            </p>
            <button onClick={() => dispatch( {type: ACTIONS.INCREMENT} )}>
                Increment
            </button>
            <button onClick={() => dispatch( {type: ACTIONS.DECREMENT} )}>
                Decrement
            </button>
        </div>
    )
}