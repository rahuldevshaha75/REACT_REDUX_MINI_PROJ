import React from 'react';
import Counter from "../component/counter/counter.jsx";

const CounterPage = () => {
    return (
        <div className="container ">
            <div className="row">
                <div className="col-4 mx-auto">
                    <Counter/>
                </div>
            </div>
        </div>
    );
};

export default CounterPage;