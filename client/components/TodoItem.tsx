import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateTodo, deleteTodo } from '../apis/todo'
import { Todo } from '../../server/models/todo'

interface Props {
  todo: Todo
}

function TodoItem({ todo }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.task_details)
  const queryClient = useQueryClient()

  // 1. Mutation for Updating (Toggling completed or editing text)
  const updateMutation = useMutation({
    mutationFn: ({ id, todo }: { id: number; todo: Partial<Todo> }) =>
      updateTodo(id, todo as Todo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todo'] })
      setIsEditing(false)
    },
  })

  // 2. Mutation for Deleting
  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todo'] })
    },
  })

  const handleToggle = () => {
    updateMutation.mutate({
      id: todo.id,
      todo: { ...todo, completed: !todo.completed },
    })
  }

  const handleDoubleClick = () => {
    setIsEditing(true)
  }

  const handleEditSubmit = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      const trimmedText = editText.trim()
      if (trimmedText) {
        updateMutation.mutate({
          id: todo.id,
          todo: { ...todo, task_details: trimmedText },
        })
      } else {
        // If they empty the text, we could delete it, but for now we'll just cancel
        setIsEditing(false)
        setEditText(todo.task_details)
      }
    } else if (event.key === 'Escape') {
      setIsEditing(false)
      setEditText(todo.task_details)
    }
  }

  const handleDelete = () => {
    deleteMutation.mutate(todo.id)
  }

  return (
    <li
      className={`${todo.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`}
    >
      <div className="view">
        <input
          id={`todo-${todo.id}`}
          className="toggle"
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          aria-label={`Mark "${todo.task_details}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <label htmlFor={`todo-${todo.id}`} onDoubleClick={handleDoubleClick}>
          {todo.task_details}
        </label>
        <button
          className="destroy"
          onClick={handleDelete}
          aria-label={`Delete "${todo.task_details}"`}
        ></button>
      </div>
      {isEditing && (
        <input
          className="edit"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleEditSubmit}
          onBlur={() => setIsEditing(false)}
          aria-label="Edit todo"
        />
      )}
    </li>
  )
}

export default TodoItem
