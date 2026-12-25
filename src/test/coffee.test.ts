import { describe, it, expect } from 'vitest'
import { app } from '../app.ts'

function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('GET /api/coffees/:id', () => {
  it('คืนข้อมูลกาแฟที่มีอยู่พร้อมสถานะ 200', async () => {
    const res = await app.request('/api/coffees/1')

    expect(res.status).toBe(200)
    expect(await res.json()).toMatchObject({ id: 1, name: 'Espresso' })
  })

  it('คืน 404 เมื่อไม่พบกาแฟตาม ID', async () => {
    const res = await app.request('/api/coffees/999')

    expect(res.status).toBe(404)
    expect(await res.json()).toHaveProperty('error')
  })
})

describe('PATCH /api/coffees/:id', () => {
  it('อัปเดต available เป็น false และคืนข้อมูลกาแฟที่อัปเดตแล้ว', async () => {
    const res = await sendJson('PATCH', '/api/coffees/1', { available: false })

    expect(res.status).toBe(200)
    expect(await res.json()).toMatchObject({ id: 1, available: false })
  })

  it('ปฏิเสธค่า available ที่ไม่ใช่ boolean', async () => {
    const res = await sendJson('PATCH', '/api/coffees/1', { available: 'false' })

    expect(res.status).toBe(400)
    expect(await res.json()).toHaveProperty('error')
  })

  it('คืน 404 เมื่อไม่พบกาแฟตาม ID', async () => {
    const res = await sendJson('PATCH', '/api/coffees/999', { available: false })

    expect(res.status).toBe(404)
    expect(await res.json()).toHaveProperty('error')
  })
})
