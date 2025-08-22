import React from 'react';
import CreateTodo from "../component/todo/createTodo.jsx";
import TodoList from "../component/todo/todoList.jsx";

const TodoPage = () => {
    return (
        <div className="container mb-lg-5">
            <div className="row mb-lg-5" >
                <div className="col-12 mb-lg-5">
                    <div className="card text-center mb-lg-5">
                        <CreateTodo/>
                        <TodoList/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TodoPage;