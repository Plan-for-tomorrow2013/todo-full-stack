import express from 'express'

import * as db from '../db/todo.ts'

import { TodoData } from '../models/todo.ts'

const router = express.Router()

// A public endpoint that anyone can access
// GET /api/v1/todo
router.get('/', async (req, res) => {
  try {
    const todo = await db.getTodo()

    res.json({ todo })
  } catch (error) {
    console.error(error)
    res.status(500).send('Something went wrong')
  }
})

// POST /api/v1/todos
router.post('/', async (req, res) => {
  const { todo } = req.body as { todo: TodoData }

  if (!todo) {
    console.error('No todo')
    return res.status(400).send('Bad request')
  }

  try {
    const newTodo = await db.addTodo(todo)

    res.status(201).json({ todo: newTodo })
  } catch (error) {
    console.error(error)
    res.status(500).send('Something went wrong')
  }
})

// PATCH /api/v1/todos
router.patch('/:id', async (req, res) => {
  const { todo } = req.body as { todo: TodoData }

  const id = Number(req.params.id)

  if (!todo || !id) {
    console.error('Bad Request - no todo or id')
    return res.status(400).send('Bad request')
  }

  try {
    const updatedTodo = await db.updateTodo(id, todo)

    res.status(200).json({ todo: updatedTodo })
  } catch (error) {
    if (error instanceof Error) {
      console.error(error)
      if (error instanceof Error) {
        return res.status(500).send(error.message)
      }
      res.status(500).send('Something went wrong')
    }
  }
})

// DELETE /api/v1/todos
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)

  if (!id) {
    console.error('Invalid todo id')
    return res.status(400).send('Bad request')
  }

  try {
    await db.deleteTodo(id)

    res.sendStatus(200)
  } catch (error) {
    console.error(error)
    if (error instanceof Error) {
      return res.status(500).send(error.message)
    }
    res.status(500).send('Something went wrong')
  }
})

export default router
