import React from 'react'
import { useState } from 'react'

const ToDoList = () => {
    const [tasks, setTasks] = useState([
        "Buy groceries",
        "Complete React assignment",
        "Prepare for ML exam",
        "Go for a 20-minute walk",
        
    ]);

    const [newTask, setNewTask] = useState('')

    function handleInputChange(e) {
        setNewTask(e.target.value)
    }
    function addTask() {
        if (newTask.trim() === '') return
        setTasks(t => [...t, newTask])
        setNewTask('')
    }
    function deleteTask(index) {
        setTasks(t => t.filter((_, i) => i !== index))

    }
    function moveTaskUp(index) {
        if (index > 0) {
            setTasks(t => {
                const newTasks = [...t]
                const temp = newTasks[index - 1]
                newTasks[index - 1] = newTasks[index]
                newTasks[index] = temp
                return newTasks
            })
        }
    }
    function moveTaskDown(index) {
        setTasks(t => {
            if (index < 0 || index >= t.length - 1) return t
            const newTasks = [...t]
            const temp = newTasks[index + 1]
            newTasks[index + 1] = newTasks[index]
            newTasks[index] = temp
            return newTasks
        })
    }
    return (
        <div className='to-do-list'>
            <h1>To-Do List</h1>
            <div>
                <input
                    type="text"
                    placeholder='Enter a task...'
                    value={newTask}
                    onChange={handleInputChange}
                />
                <button onClick={addTask}>Add Task</button>

            </div>

            <ol>
                {tasks.map((task, index) => (
                    <li key={index}>
                        <span className='text'>{task}</span>
                        <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
                        <button className='moveup-button' onClick={() => moveTaskUp(index)}>Up</button>
                        <button className='movedown-button' onClick={() => moveTaskDown(index)}>Down</button>
                    </li>
                ))}
            </ol>

        </div>
    )
}

export default ToDoList
