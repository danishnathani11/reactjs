import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTask, deleteTask, toggleTask } from '../features/tasks/taskSlice'

export default function TaskList() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const tasks = useSelector(state => state.tasks.items)
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      dispatch(addTask({ title, description }))
      setTitle('')
      setDescription('')
    }
  }

  const handleDelete = (id) => {
    dispatch(deleteTask(id))
  }

  const handleToggle = (id) => {
    dispatch(toggleTask(id))
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="task-container">
      <div className="form-section">
        <h2>Add New Task</h2>
        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label htmlFor="title">Task Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              className="form-input"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Add Task
          </button>
        </form>
      </div>

      <div className="list-section">
        <h2>Your Tasks</h2>
        {tasks.length === 0 ? (
          <div className="empty-state">No tasks yet. Add one to get started!</div>
        ) : (
          <div className="task-list">
            {tasks.map(task => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className="task-content">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggle(task.id)}
                    className="task-checkbox"
                  />
                  <div className="task-details">
                    <h3 className="task-title">{task.title}</h3>
                    {task.description && <p className="task-description">{task.description}</p>}
                    <span className="task-date">{formatDate(task.createdAt)}</span>
                  </div>
                </div>
                <button onClick={() => handleDelete(task.id)} className="btn btn-danger">
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
