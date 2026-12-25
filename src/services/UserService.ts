export interface User {
  id: number
  email: string
  name: string
  lastname: string
}

export type NewUser = Omit<User, 'id'>

export interface UserRepository {
  findAll(): Promise<User[]>
  findById(id: number): Promise<User | undefined>
  create(data: NewUser): Promise<User>
  update(id: number, data: Partial<NewUser>): Promise<User | undefined>
  remove(id: number): Promise<boolean>
}

export class UserService implements UserRepository {
  private users: User[] = []
  private nextId = 1

  constructor(initialUsers: NewUser[] = []) {
    for (const data of initialUsers) {
      this.users.push({ id: this.nextId++, ...data })
    }
  }

  async findAll(): Promise<User[]> {
    return this.users
  }

  async findById(id: number): Promise<User | undefined> {
    return this.users.find((user) => user.id === id)
  }

  async create(data: NewUser): Promise<User> {
    const user: User = { id: this.nextId++, ...data }
    this.users.push(user)
    return user
  }

  async update(id: number, data: Partial<NewUser>): Promise<User | undefined> {
    const user = await this.findById(id)
    if (!user) return undefined
    if (data.email !== undefined) user.email = data.email
    if (data.name !== undefined) user.name = data.name
    if (data.lastname !== undefined) user.lastname = data.lastname
    return user
  }

  async remove(id: number): Promise<boolean> {
    const index = this.users.findIndex((user) => user.id === id)
    if (index === -1) return false
    this.users.splice(index, 1)
    return true
  }
}
