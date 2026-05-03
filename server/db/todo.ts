import { Todo, TodoData } from '../models/todo.ts'
import connection from './connection.ts'

export async function getTodo(db = connection): Promise<Todo[]> {
  return db('todo').select().orderBy('id')
}

export async function addTodo(todo: TodoData, db = connection): Promise<Todo> {
  const [id] = await db('todo').insert(todo)
  return { id, ...todo }
}

export async function updateTodo(
  id: number,
  todo: TodoData,
  db = connection,
): Promise<Todo> {
  await db('todo').where('id', id).update(todo)
  return { id, ...todo }
}

export async function deleteTodo(id: number, db = connection): Promise<void> {
  await db('todo').where('id', id).delete()
}
