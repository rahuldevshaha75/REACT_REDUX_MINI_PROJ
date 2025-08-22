import React from 'react';
import CounterPage from "./pages/CounterPage.jsx";
import TodoPage from "./pages/TodoPage.jsx";
import { Provider } from 'react-redux';
import store from '../src/redux/store/store.js';


const App = () => {
    return (
        <div>
            <Provider store = {store}>
                <CounterPage/>
                <TodoPage/>
            </Provider>
        </div>
    );
};

export default App;