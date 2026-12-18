export { app } from './user-api.ts'

import { initialMenu } from './coffee.ts'
import {
  listAvailable,
  findCoffee,
  orderTotal,
  addCoffee,
  removeCoffee,
  averagePrice,
} from './menu-functions.ts'
import { CoffeeMenu } from './coffee-menu.ts'

console.log('===== ส่วนที่ 1: ฟังก์ชัน =====')
const workingMenu = [...initialMenu]

console.log('เมนูที่พร้อมขาย:')
for (const item of listAvailable(workingMenu)) {
  console.log(`  ${item.id}. ${item.name.padEnd(10)} ${item.type.padEnd(6)} ${item.price} บาท`)
}

console.log(`ค้นหา id 2: ${findCoffee(workingMenu, 2)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${findCoffee(workingMenu, 9)?.name ?? 'ไม่พบ'}`)

try {
  console.log(`ออร์เดอร์ [1, 2, 2]: ${orderTotal(workingMenu, [1, 2, 2])} บาท`)
} catch (error) {
  console.log(`ออร์เดอร์ [1, 2, 2]: ไม่สำเร็จ - ${error instanceof Error ? error.message : String(error)}`)
}

try {
  console.log(`ออร์เดอร์ [3]: ${orderTotal(workingMenu, [3])} บาท`)
} catch (error) {
  console.log(`ออร์เดอร์ [3]: ไม่สำเร็จ - ${error instanceof Error ? error.message : String(error)}`)
}

try {
  console.log(`ออร์เดอร์ [9]: ${orderTotal(workingMenu, [9])} บาท`)
} catch (error) {
  console.log(`ออร์เดอร์ [9]: ไม่สำเร็จ - ${error instanceof Error ? error.message : String(error)}`)
}

try {
  addCoffee(workingMenu, { id: 6, name: 'Matcha', price: 75, type: 'frappe', available: true })
  console.log('เพิ่ม Matcha: สำเร็จ')
} catch (error) {
  console.log(`เพิ่ม Matcha: ไม่สำเร็จ - ${error instanceof Error ? error.message : String(error)}`)
}

try {
  addCoffee(workingMenu, { id: 6, name: 'Matcha', price: 75, type: 'frappe', available: true })
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch (error) {
  console.log(`เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${error instanceof Error ? error.message : String(error)}`)
}

console.log(`ลบ id 1: ${removeCoffee(workingMenu, 1)} | ลบ id 1 ซ้ำ: ${removeCoffee(workingMenu, 1)}`)

console.log('เมนูทั้งหมดหลังเพิ่ม/ลบ:')
for (const item of workingMenu) {
  const status = item.available ? '' : ' (หมด)'
  console.log(`  ${item.id}. ${item.name.padEnd(10)} ${item.type.padEnd(6)} ${item.price} บาท${status}`)
}

console.log(`ราคาเฉลี่ย: ${averagePrice(workingMenu).toFixed(2)} บาท`)

console.log('\n===== ส่วนที่ 2: คลาส CoffeeMenu =====')
const menuStore = new CoffeeMenu(initialMenu)

console.log('เมนูที่พร้อมขาย:')
for (const item of menuStore.listAvailable()) {
  console.log(`  ${item.id}. ${item.name.padEnd(10)} ${item.type.padEnd(6)} ${item.price} บาท`)
}

console.log('เมนูแบบเย็น:')
for (const item of menuStore.listByType('iced')) {
  console.log(`  ${item.id}. ${item.name.padEnd(10)} ${item.type.padEnd(6)} ${item.price} บาท`)
}

console.log(`ค้นหา id 4: ${menuStore.findById(4)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${menuStore.findById(9)?.name ?? 'ไม่พบ'}`)

try {
  console.log(`ออร์เดอร์ [2, 4, 4]: ${menuStore.orderTotal([2, 4, 4])} บาท`)
} catch (error) {
  console.log(`ออร์เดอร์ [2, 4, 4]: ไม่สำเร็จ - ${error instanceof Error ? error.message : String(error)}`)
}

try {
  console.log(`ออร์เดอร์ [3, 9]: ${menuStore.orderTotal([3, 9])} บาท`)
} catch (error) {
  console.log(`ออร์เดอร์ [3, 9]: ไม่สำเร็จ - ${error instanceof Error ? error.message : String(error)}`)
}

try {
  menuStore.add({ id: 6, name: 'Matcha', price: 75, type: 'frappe', available: true })
  console.log(`เพิ่ม Matcha: สำเร็จ มี ${menuStore.count} เมนู`)
} catch (error) {
  console.log(`เพิ่ม Matcha: ไม่สำเร็จ - ${error instanceof Error ? error.message : String(error)}`)
}

try {
  menuStore.add({ id: 6, name: 'Matcha', price: 75, type: 'frappe', available: true })
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch (error) {
  console.log(`เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${error instanceof Error ? error.message : String(error)}`)
}

console.log(
  `ลบ id 3: ${menuStore.remove(3)} | ลบ id 3 ซ้ำ: ${menuStore.remove(3)} | เหลือ ${menuStore.count} เมนู`,
)
console.log(`ราคาเฉลี่ย: ${menuStore.averagePrice().toFixed(2)} บาท`)
console.log(`initialMenu ยังมี ${initialMenu.length} เมนู (ไม่ถูกแก้ไข)`)