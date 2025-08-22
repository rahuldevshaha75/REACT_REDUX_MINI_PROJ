import React from 'react';
import {useDispatch, useSelector} from "react-redux";
import Swal from "sweetalert2";
import store from "../../redux/store/store.js";
import {deleteTodo, editTodo} from "../../redux/state/todo/todoSlice.js";

const TodoList = () => {

    let todoItems = useSelector((state)=>state.todo.value)
    let dispatch = useDispatch();

    const handleEditTodo= (item, i)=>{
        Swal.fire({
            title: 'Update Task Name',
            input: 'text',
            inputValue: item,
            inputValidator:(value)=>{
                if(value){
                    dispatch(editTodo(
                        {
                            index:i,
                            task:value
                        }
                    ))
                }
            }
        })
    }
    const handleDeleteTodo =(i)=>{
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                store.dispatch(deleteTodo(i))
            }
        })
    }

    return (
        <table className="table">
            <tr>
                <th>No</th>
                <th>Name</th>
                <th>Edit</th>
                <th>Delete</th>
            </tr>
            {
                todoItems && todoItems.length > 0? (
                    todoItems.map((item, i)=> {
                        return <tr key={i}>
                            <td>{i+1}</td>
                            <td>{item}</td>
                            <td className="py-2">
                                <button className="btn btn-primary" onClick={()=>handleEditTodo(item, i)}>Edit</button>
                            </td>
                            <td >
                                <button className="btn btn-danger" onClick={()=>handleDeleteTodo(i)}>Delete</button>
                            </td>
                        </tr>
                    })
                ):(<p className="table-hover m-lg-4 text-danger d-flex align-items-center justify-content-center">No Item Found!</p>)
            }
        </table>
    );
};

export default TodoList;