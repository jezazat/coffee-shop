import { serve } from '@hono/node-server'
import { app } from './user-api.ts'

const port = Number(process.env.PORT ?? 3000)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new RangeError('PORT must be an integer between 1 and 65535')
}

serve({ fetch: app.fetch, hostname: '127.0.0.1', port }, () => {
  console.log(`Coffee shop API listening on http://localhost:${port}`)
})
