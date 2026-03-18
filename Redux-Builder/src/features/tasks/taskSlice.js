import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  loading: false,
  error: null,
}

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.items.push({
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description,
        completed: false,
        createdAt: new Date().toISOString(),
      })
    },
    deleteTask: (state, action) => {
      state.items = state.items.filter(task => task.id !== action.payload)
    },
    toggleTask: (state, action) => {
      const task = state.items.find(task => task.id === action.payload)
      if (task) {
        task.completed = !task.completed
      }
    },
    updateTask: (state, action) => {
      const task = state.items.find(task => task.id === action.payload.id)
      if (task) {
        task.title = action.payload.title
        task.description = action.payload.description
      }
    },
    loadTasks: (state, action) => {
      state.items = action.payload
    },
  },
})

export const { addTask, deleteTask, toggleTask, updateTask, loadTasks } = taskSlice.actions
export default taskSlice.reducer
