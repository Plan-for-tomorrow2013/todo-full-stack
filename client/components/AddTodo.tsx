import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addTodo } from '../apis/todo'

function AddTodo() {
  const [task, setTask] = useState('')
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      // Invalidate and refetch queries
      queryClient.invalidateQueries({ queryKey: ['todo'] })
      setTask('')
    },
  })

  const handleSubmit = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && task.trim()) {
      mutation.mutate({
        task_details: task,
        priority: 1,
        completed: false,
      })
    }
  }

  return (
    <input
      className="new-todo"
      placeholder="What needs to be done?"
      aria-label="What needs to be done?"
      autoFocus={true}
      value={task}
      onChange={(e) => setTask(e.target.value)}
      onKeyDown={handleSubmit}
    />
  )
}
export default AddTodo
