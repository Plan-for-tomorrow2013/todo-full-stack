export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('todo').del()
  await knex('todo').insert([
    { id: 1, task_details: 'breakfast', priority: '1', completed: 'True' },
    { id: 2, task_details: 'lunch', priority: '2', completed: 'False' },
    { id: 3, task_details: 'dinner', priority: '3', completed: 'True' },
  ])
}
