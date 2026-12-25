export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

export type NewCoffee = Omit<Coffee, 'id'>

export interface CoffeeRepository {
  findAll(): Promise<Coffee[]>
  findById(id: number): Promise<Coffee | undefined>
  create(data: NewCoffee): Promise<Coffee>
  update(id: number, data: Partial<NewCoffee>): Promise<Coffee | undefined>
  remove(id: number): Promise<boolean>
}

export class CoffeeService implements CoffeeRepository {
  private coffees: Coffee[]
  private nextId = 1

  constructor(initialCoffees: NewCoffee[] = []) {
    this.coffees = initialCoffees.map((coffee) => {
      const id = this.nextId++
      return { id, ...coffee }
    })
  }

  async findAll(): Promise<Coffee[]> {
    return this.coffees
  }

  async findById(id: number): Promise<Coffee | undefined> {
    return this.coffees.find((coffee) => coffee.id === id)
  }

  async create(data: NewCoffee): Promise<Coffee> {
    const coffee: Coffee = { id: this.nextId++, ...data }
    this.coffees.push(coffee)
    return coffee
  }

  async update(id: number, data: Partial<NewCoffee>): Promise<Coffee | undefined> {
    const coffee = await this.findById(id)
    if (!coffee) return undefined
    Object.assign(coffee, data)
    return coffee
  }

  async remove(id: number): Promise<boolean> {
    const index = this.coffees.findIndex((coffee) => coffee.id === id)
    if (index === -1) return false
    this.coffees.splice(index, 1)
    return true
  }
}
