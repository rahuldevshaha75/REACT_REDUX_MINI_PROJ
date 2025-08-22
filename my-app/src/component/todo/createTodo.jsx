import React, {useRef} from 'react';
import {useDispatch} from "react-redux";
import {addTodo} from "../../redux/state/todo/todoSlice.js";

const CreateTodo = () => {
    const todoRef = useRef();
    const dispatch = useDispatch();

    const handleCreateTodo = () => {
        const newTodo = todoRef.current.value;

        // if (!newTodo.trim()) {
        //     alert("Please enter a todo item.");
        //     return;
        // }

        dispatch(addTodo(newTodo));
        // alert(`Todo added: ${newTodo}`);

        // Optional: clear the input
        todoRef.current.value = "";
    };


    return (
        <>
            <div className="card-header">
                <h3>Create Todo</h3>
            </div>
            <div className="card-body d-flex justify-content-between align-items-center">
                <input ref={todoRef} type="text" placeholder="Create New Todo" className="form-control"/>
                <button className="btn btn-success w-25 mx-2" onClick={handleCreateTodo}>Add New Task</button>
            </div>

        </>
    );
};

export default CreateTodo;