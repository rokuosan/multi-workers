import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})
app.get("/api", (c) => {
  return c.text('Hello API!')
})
app.get('/api/health', (c) => {
  return c.json({ status: 'ok' })
})
app.get('/api/hello', (c) => {
  return c.json({ message: 'Hello from Hono!' })
})

export default app
