import request from 'superagent'
import { Todo, TodoData } from '../../server/models/todo'

const rootUrl = '/api/v1/todo'

// GET
export async function getTodo(): Promise<Todo[]> {
  const result = await request.get(rootUrl)
  return result.body.todo
}

// ADD
export async function addTodo(todo: TodoData): Promise<Todo> {
  const result = await request.post(rootUrl).send({ todo })
  return result.body.todo
}

// UPDATE
export async function updateTodo(id: number, todo: TodoData): Promise<Todo> {
  const result = await request.patch(`${rootUrl}/${id}`).send({ todo })
  return result.body.todo
}

// DELETE
export async function deleteTodo(id: number): Promise<void> {
  await request.delete(`${rootUrl}/${id}`)
}
