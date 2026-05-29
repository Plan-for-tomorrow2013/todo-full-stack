import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import AddTodo from './AddTodo.tsx'
import TodoItem from './TodoItem.tsx'
import { getTodo, deleteTodo } from '../apis/todo.ts'

function App() {
  const [filter, setFilter] = useState('all')
  const queryClient = useQueryClient()

  const {
    data: todo,
    isPending,
    error,
  } = useQuery({ queryKey: ['todo'], queryFn: () => getTodo() })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todo'] })
    },
  })

  if (isPending || !todo) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>Error Loading toDo</p>
  }

  const handleClearCompleted = () => {
    const completedTodos = todo.filter((t) => t.completed)
    completedTodos.forEach((t) => deleteMutation.mutate(t.id))
  }

  const filteredTodos = todo.filter((item) => {
    if (filter === 'active') return !item.completed
    if (filter === 'completed') return item.completed
    return true
  })

  return (
    <>
      <section className="todoapp">
        <header className="header">
          <h1>todos</h1>
          <AddTodo />
        </header>

        <section className="main">
          <input
            id="toggle-all"
            className="toggle-all"
            type="checkbox"
            aria-label="Mark all as complete"
          />
          <label htmlFor="toggle-all">Mark all as complete</label>
          <ul className="todo-list">
            {filteredTodos.map((item) => (
              <TodoItem key={item.id} todo={item} />
            ))}
          </ul>
        </section>

        <footer className="footer">
          <span className="todo-count">
            <strong>{todo.filter((t) => !t.completed).length}</strong> items left
          </span>
          <ul className="filters">
            <li>
              <a
                className={filter === 'all' ? 'selected' : ''}
                href="#/"
                onClick={() => setFilter('all')}
              >
                All
              </a>
            </li>
            <li>
              <a
                className={filter === 'active' ? 'selected' : ''}
                href="#/active"
                onClick={() => setFilter('active')}
              >
                Active
              </a>
            </li>
            <li>
              <a
                className={filter === 'completed' ? 'selected' : ''}
                href="#/completed"
                onClick={() => setFilter('completed')}
              >
                Completed
              </a>
            </li>
          </ul>
          <button className="clear-completed" onClick={handleClearCompleted}>
            Clear completed
          </button>
        </footer>
      </section>


      <footer className="info">
        <p>Double-click to edit a todo</p>
        <p>
          Created by <a href="http://todomvc.com">you</a>
        </p>
        <p>
          Part of <a href="http://todomvc.com">TodoMVC</a>
        </p>
      </footer>
    </>
  )
}

export default App
