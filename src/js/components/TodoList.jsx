import React, { useState } from "react";

const TodoList = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    const addTask = () => {
        if (newTask.trim() === "") return;

        setTasks([...tasks, newTask]);
        setNewTask("");
    };

    const deleteTask = (indexToDelete) => {
        const filteredTasks = tasks.filter((task, index) => index !== indexToDelete);
        setTasks(filteredTasks);
    };

    return (
        <div className="todo-page">
            <div className="todo-card">
            <h1>Todo List</h1>

            <input
                className="todo-input"
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        addTask();
                    }
                }}
                placeholder="What needs to be done?"
            />

            <ul className="todo-list">
                {tasks.length === 0 ? (
                    <li className="empty-message">No tasks, add a task</li>
                ) : (
                    tasks.map((task, index) => (
                        <li className="todo-item" key={index}>
                            <span>{task}</span>

                            <button
                            className="delete-button"
                            onClick={() => deleteTask(index)}
                            >
                                x
                            </button>
                        </li>
                    ))
                )}
            </ul>
        </div>
    </div>
    );
};

export default TodoList;
