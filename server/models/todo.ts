export interface TodoData {
  task_details: string
  priority: number
  completed: boolean
}

export interface Todo extends TodoData {
  id: number
}
