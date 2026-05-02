export function up(knex) {
  return knex.schema.createTable('todo', (table) => {
    table.increments('id').primary()
    table.string('task_details')
    table.integer('priority')
    table.boolean('completed')
  })
}

export function down(knex) {
  return knex.schema.dropTable('todo')
}
