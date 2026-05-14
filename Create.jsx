import React, { useState } from 'react'
import axios from 'axios'

const Create = ({ onAdded }) => {
  const [task, setTask] = useState('')

  const handleAdd = () => {
    if (!task.trim()) return
    axios.post('http://localhost:3001/add', { task: task })
      .then(() => {
        setTask('')
        onAdded?.()
      })
      .catch(err => console.log(err))
  }

  return (
    <div className="create">
      <input
        type="text"
        className="create-input"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button type="button" className="create-btn" onClick={handleAdd}>
        Add
      </button>
    </div>
  )
}

export default Create
