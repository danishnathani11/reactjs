import { useSelector } from 'react-redux'
import TaskList from './components/TaskList'
import './App.css'

function App() {
  const tasks = useSelector(state => state.tasks.items)
  const completedCount = tasks.filter(t => t.completed).length

  return (
    <div className="app">
      <header className="app-header">
        <h1>Redux Task Builder</h1>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="stats">
            <div className="stat-card">
              <span className="stat-label">Total Tasks</span>
              <span className="stat-value">{tasks.length}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Completed</span>
              <span className="stat-value">{completedCount}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Remaining</span>
              <span className="stat-value">{tasks.length - completedCount}</span>
            </div>
          </div>

          <TaskList />
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; © 2026 Danish Nathani. All rights reserved</p>
      </footer>
    </div>
  )
}

export default App
