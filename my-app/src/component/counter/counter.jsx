import React, { useRef } from 'react';
import {useSelector, useDispatch} from 'react-redux'
import {decrement, increment, setCustom} from "../../redux/state/counter/counterSlice.js";

const Counter = () => {
    const countRef = useRef();
    const count = useSelector((state)=>state.counter.value);
    const dispatch = useDispatch();

    return (
                <div className="card my-5 mx-auto text-center">
                    <div className="card-header bg-secondary  text-light">
                        <h4>Counter App</h4>
                    </div>
                    <div className="card-body mx-auto text-center">
                        <h1 className="">Counter: {count}</h1>
                        <div className="btns my-4">
                            <button className="btn btn-success m-2" onClick={()=>{dispatch(increment())}}>Increment</button>
                            <button className="btn btn-danger" onClick={()=>{dispatch(decrement())}}>Decrement</button>
                        </div>
                        <div className="custom-input my-3 mx-auto">
                            <input ref={countRef} type="text" className="form-control" style={{outline:'none', boxShadow: 'none'}}/>
                            <button className="btn btn-primary m-3" onClick={()=>{dispatch(setCustom(countRef.current.value))}}>Set Custom</button>
                        </div>
                    </div>
                </div>
    );
};

export default Counter;