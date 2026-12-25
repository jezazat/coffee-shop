import { Hono } from 'hono'
import type { Coffee } from './coffee.ts'
import { initialMenu } from './coffee.ts'

interface User {
  id: number
  email: string
  name: string
  lastname: string
}

const users: User[] = []
let nextUserId = 1
const coffees: Coffee[] = initialMenu.map((coffee) => ({ ...coffee }))

export const app = new Hono()

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

async function readJsonBody(context: {
  req: { json: () => Promise<unknown> }
}): Promise<unknown> {
  try {
    return await context.req.json()
  } catch {
    return undefined
  }
}

function findUser(id: string): User | undefined {
  const parsedId = Number(id)
  if (!Number.isSafeInteger(parsedId) || parsedId <= 0) {
    return undefined
  }
  return users.find((user) => user.id === parsedId)
}

function findCoffee(id: string): Coffee | undefined {
  const parsedId = Number(id)
  if (!Number.isSafeInteger(parsedId) || parsedId <= 0) {
    return undefined
  }
  return coffees.find((coffee) => coffee.id === parsedId)
}

app.get('/api/hello', (context) => context.json({ message: 'Hello Hono server' }))

app.get('/api/users', (context) => context.json(users))

app.post('/api/users', async (context) => {
  const body = await readJsonBody(context)
  if (
    !isRecord(body) ||
    !isNonEmptyString(body.email) ||
    !isNonEmptyString(body.name) ||
    !isNonEmptyString(body.lastname)
  ) {
    return context.json({ error: 'email, name, and lastname are required' }, 400)
  }

  const user: User = {
    id: nextUserId++,
    email: body.email,
    name: body.name,
    lastname: body.lastname,
  }
  users.push(user)
  return context.json(user, 201)
})

app.get('/api/users/:id', (context) => {
  const user = findUser(context.req.param('id'))
  if (!user) {
    return context.json({ error: 'User not found' }, 404)
  }
  return context.json(user)
})

app.patch('/api/users/:id', async (context) => {
  const user = findUser(context.req.param('id'))
  if (!user) {
    return context.json({ error: 'User not found' }, 404)
  }

  const body = await readJsonBody(context)
  if (
    !isRecord(body) ||
    (!('name' in body) && !('lastname' in body) && !('email' in body)) ||
    ('name' in body && !isNonEmptyString(body.name)) ||
    ('lastname' in body && !isNonEmptyString(body.lastname)) ||
    ('email' in body && !isNonEmptyString(body.email))
  ) {
    return context.json({ error: 'Provide a valid name, lastname, or email' }, 400)
  }

  if (typeof body.name === 'string') user.name = body.name
  if (typeof body.lastname === 'string') user.lastname = body.lastname
  if (typeof body.email === 'string') user.email = body.email
  return context.json(user)
})

app.delete('/api/users/:id', (context) => {
  const user = findUser(context.req.param('id'))
  if (!user) {
    return context.json({ error: 'User not found' }, 404)
  }
  users.splice(users.indexOf(user), 1)
  return context.body(null, 204)
})

app.get('/api/coffees/:id', (context) => {
  const coffee = findCoffee(context.req.param('id'))
  if (!coffee) {
    return context.json({ error: 'Coffee not found' }, 404)
  }
  return context.json(coffee)
})

app.patch('/api/coffees/:id', async (context) => {
  const coffee = findCoffee(context.req.param('id'))
  if (!coffee) {
    return context.json({ error: 'Coffee not found' }, 404)
  }

  const body = await readJsonBody(context)
  if (!isRecord(body) || typeof body.available !== 'boolean') {
    return context.json({ error: 'available must be a boolean' }, 400)
  }

  coffee.available = body.available
  return context.json(coffee)
})
