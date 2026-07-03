import { useEffect, useRef, useState } from 'react'

export default function TodoItem({ todo, onToggle, onDestroy, onSave }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [editing])

  const startEdit = () => {
    setDraft(todo.title)
    setEditing(true)
  }

  const commit = () => {
    const title = draft.trim()
    if (title) {
      onSave(todo.id, title)
    } else {
      onDestroy(todo.id)
    }
    setEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') commit()
    else if (e.key === 'Escape') {
      setDraft(todo.title)
      setEditing(false)
    }
  }

  const classes = [
    todo.completed ? 'completed' : '',
    editing ? 'editing' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <li className={classes}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <label onDoubleClick={startEdit}>{todo.title}</label>
        <button className="destroy" onClick={() => onDestroy(todo.id)} />
      </div>
      {editing && (
        <input
          ref={inputRef}
          className="edit"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
        />
      )}
    </li>
  )
}
