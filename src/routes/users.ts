import { Hono } from 'hono'
import {
  UserService,
  type NewUser,
  type UserRepository,
} from '../services/UserService.ts'

const userService: UserRepository = new UserService([
  { email: 'somchai@example.com', name: 'Somchai', lastname: 'Jaidee' },
])

function isValidId(value: string): boolean {
  const id = Number(value)
  return Number.isSafeInteger(id) && id > 0
}

export const usersRoute = new Hono()
  .get('/', async (c) => c.json(await userService.findAll()))

  .get('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    if (!isValidId(c.req.param('id'))) {
      return c.json({ error: 'User not found' }, 404)
    }

    const user = await userService.findById(id)
    if (!user) return c.json({ error: 'User not found' }, 404)
    return c.json(user)
  })

  .post('/', async (c) => {
    const body = await c.req.json<Partial<NewUser>>()
    if (!body.email || !body.name || !body.lastname) {
      return c.json({ error: 'email, name, and lastname are required' }, 400)
    }

    const user = await userService.create({
      email: body.email,
      name: body.name,
      lastname: body.lastname,
    })
    return c.json(user, 201)
  })

  .patch('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    if (!isValidId(c.req.param('id'))) {
      return c.json({ error: 'User not found' }, 404)
    }

    const body = await c.req.json<Partial<NewUser>>()
    const user = await userService.update(id, body)
    if (!user) return c.json({ error: 'User not found' }, 404)
    return c.json(user)
  })

  .delete('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    if (!isValidId(c.req.param('id'))) {
      return c.json({ error: 'User not found' }, 404)
    }

    const deleted = await userService.remove(id)
    if (!deleted) return c.json({ error: 'User not found' }, 404)
    return c.body(null, 204)
  })
