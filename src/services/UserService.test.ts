import { describe, it, expect } from 'vitest'
import { UserService } from './UserService.ts'

describe('UserService (in-memory)', () => {
  it('accepts initial data and assigns ids automatically', async () => {
    const service = new UserService([{ email: 'a@example.com', name: 'A', lastname: 'One' }])
    expect(await service.findAll()).toEqual([
      { id: 1, email: 'a@example.com', name: 'A', lastname: 'One' },
    ])
  })

  it('creates and finds a user', async () => {
    const service = new UserService()
    const user = await service.create({ email: 'b@example.com', name: 'B', lastname: 'Two' })
    expect(await service.findById(user.id)).toEqual(user)
  })

  it('updates only provided fields and returns undefined when missing', async () => {
    const service = new UserService([{ email: 'c@example.com', name: 'C', lastname: 'Three' }])
    expect(await service.update(1, { name: 'CC' })).toMatchObject({ name: 'CC', lastname: 'Three' })
    expect(await service.update(99, { name: 'X' })).toBeUndefined()
  })

  it('removes existing users and returns false for missing users', async () => {
    const service = new UserService([{ email: 'd@example.com', name: 'D', lastname: 'Four' }])
    expect(await service.remove(1)).toBe(true)
    expect(await service.remove(1)).toBe(false)
  })
})
