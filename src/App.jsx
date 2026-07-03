import { useEffect, useReducer, useState, useMemo, useCallback } from 'react'
import TodoItem from './components/TodoItem.jsx'
import Footer from './components/Footer.jsx'

const STORAGE_KEY = 'starup-todomvc.todos'

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

let uid = 0
const nextId = () => `${Date.now()}-${uid++}`

function reducer(todos, action) {
  switch (action.type) {
    case 'add':
      return [...todos, { id: nextId(), title: action.title, completed: false }]
    case 'toggle':
      return todos.map((t) =>
        t.id === action.id ? { ...t, completed: !t.completed } : t,
      )
    case 'toggleAll':
      return todos.map((t) => ({ ...t, completed: action.completed }))
    case 'destroy':
      return todos.filter((t) => t.id !== action.id)
    case 'save':
      return todos.map((t) =>
        t.id === action.id ? { ...t, title: action.title } : t,
      )
    case 'clearCompleted':
      return todos.filter((t) => !t.completed)
    default:
      return todos
  }
}

function currentFilter() {
  const hash = window.location.hash.replace(/^#\//, '')
  if (hash === 'active' || hash === 'completed') return hash
  return 'all'
}

export default function App() {
  const [todos, dispatch] = useReducer(reducer, undefined, loadTodos)
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState(currentFilter)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    const onHashChange = () => setFilter(currentFilter())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed)
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos
  }, [todos, filter])

  const remaining = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos],
  )
  const allCompleted = todos.length > 0 && remaining === 0

  const handleSubmit = (e) => {
    e.preventDefault()
    const title = input.trim()
    if (!title) return
    dispatch({ type: 'add', title })
    setInput('')
  }

  const toggle = useCallback((id) => dispatch({ type: 'toggle', id }), [])
  const destroy = useCallback((id) => dispatch({ type: 'destroy', id }), [])
  const save = useCallback(
    (id, title) => dispatch({ type: 'save', id, title }),
    [],
  )

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <form onSubmit={handleSubmit}>
          <input
            className="new-todo"
            placeholder="What needs to be done?"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </form>
      </header>

      {todos.length > 0 && (
        <section className="main">
          <input
            id="toggle-all"
            className="toggle-all"
            type="checkbox"
            checked={allCompleted}
            onChange={(e) =>
              dispatch({ type: 'toggleAll', completed: e.target.checked })
            }
          />
          <label htmlFor="toggle-all">Mark all as complete</label>
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggle}
                onDestroy={destroy}
                onSave={save}
              />
            ))}
          </ul>
        </section>
      )}

      {todos.length > 0 && (
        <Footer
          remaining={remaining}
          filter={filter}
          hasCompleted={todos.length - remaining > 0}
          onClearCompleted={() => dispatch({ type: 'clearCompleted' })}
        />
      )}
    </section>
  )
}
