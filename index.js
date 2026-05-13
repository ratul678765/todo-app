const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const TodoModel = require('./Model/Todo')

const app = express()
app.use(cors())
app.use(express.json())

const uri = "mongodb://ratul:aBc123089@ac-w9t2x5c-shard-00-00.yiym229.mongodb.net:27017,ac-w9t2x5c-shard-00-01.yiym229.mongodb.net:27017,ac-w9t2x5c-shard-00-02.yiym229.mongodb.net:27017/?ssl=true&replicaSet=atlas-m15nhp-shard-0&authSource=admin&appName=Cluster0"

mongoose.connect(uri)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Failed to connect to MongoDB', err))

// Get all todos
app.get('/get', (req, res) => {
  TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.status(500).json({ error: 'Failed to fetch tasks' }))
})

// Add a todo
app.post('/add', (req, res) => {
  const task = req.body.task
  TodoModel.create({ task: task })
    .then(result => res.json(result))
    .catch(err => res.status(500).json({ error: 'Failed to add task' }))
})

// Delete a todo
app.delete('/delete/:id', (req, res) => {
  const { id } = req.params
  TodoModel.findByIdAndDelete(id)
    .then(result => res.json(result))
    .catch(err => res.status(500).json({ error: 'Failed to delete task' }))
})

app.listen(3001, () => {
  console.log('Server is running on port 3001')
})
