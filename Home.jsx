import React, { useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import Create from './Create'
import './App.css'

function Home() {
  const [todos, setTodos] = useState([])

  const fetchTodos = useCallback(() => {
    axios.get('http://localhost:3001/get')
      .then(result => setTodos(result.data))
      .catch(err => console.log(err))
  }, [])

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3001/delete/${id}`)
      .then(() => fetchTodos())
      .catch(err => console.log(err))
  }

  return (
    <div className="home">
      <h2 className="home-title">Todo List Work</h2>
      <Create onAdded={fetchTodos} />

      <div className="todo-list">
        {todos.length === 0 ? (
          <h2 className="empty-text">No Records Found</h2>
        ) : (
          todos.map(todo => (
            <div key={todo._id} className="todo-item">
              <span className="todo-task">{todo.task}</span>
              <button
                type="button"
                className="delete-btn"
                onClick={() => handleDelete(todo._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Home
