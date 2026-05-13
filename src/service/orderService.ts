//* @challange: consider concurrent access to the JSON file (race conditions) (SOLVED)
//* @challange: add input validation (SOLVED)
//* @challenge: decide where to handle and propagate errors (throw vs return values) (SOLVED)


import path from "node:path";
import type { Order } from "../type/type";
import fs from 'fs/promises'
import { resolve } from "node:dns";

//~ const dbPath = path.join(process.cwd(), "database/data.json")
const dbPath = path.join(process.cwd(), 'database', 'data.json')
// console.log(dbPath)



class OrderService {

  private writeLock: Promise<void> = Promise.resolve();

  //& lock function 
  private async withLock<T>(fn: () => Promise<T>): Promise<T> {
    const previousLock = this.writeLock;

    let resease!: () => void;
    this.writeLock = new Promise<void>((resolve) => {
      resease = resolve;
    })
    await previousLock

    try {
      return await fn()
    } finally {
      resease()
    }
  }



  //& read order from database
  private async readData(): Promise<Order[]> {
    try {
      const data = await fs.readFile(dbPath, "utf-8")
      //~ console.log(JSON.parse(data))
      return JSON.parse(data)
    } 
    catch (error) {
      throw new Error("Failed to read database file");
    }
  }



  //& write new order into databased order.
  private async writeData(data: Order[]) {
    try {
      await fs.writeFile(dbPath, JSON.stringify(data, null, 2))
    } 
    catch (error) {
      throw new Error("Failed to write database file");
    }
  }



  //& GET
  async get() {
    const data = await this.readData()
    return data
  }



  //& GET by id
  async getById(id: string) {
    const data = await this.readData()
    return data.find((o) => o.orderId === id || null)
  }



  //& create
  async create(order: Omit<Order, "orderId">): Promise<Order> {
    return this.withLock(async () => {
      const data = await this.readData()
      console.log('new information for order create ', order)
      const newOrder: Order = {
        ...order,
        orderId: String(Date.now())
      }
      data.push(newOrder)
      await this.writeData(data)
      return newOrder
    })
  }



  //& update
  async update(id: string, updateData: Partial<Omit<Order, "orderId">>): Promise<Order | null> {
    return this.withLock(async () => {
      let data = await this.readData()
      // console.log(id)

      const index = data.findIndex(order => order.orderId === id)
      // console.log(index)
      if (index === -1) return null

      /*  
        old = {id: 1, name: 'abc', status: 'pending'}
        change = {status: 'done'}
        updated = {id: 1, name: 'abc', status: 'done'}
      */

      const { orderId, ...safeUpdateData } = updateData as Partial<Order>

      data[index] = {
        ...data[index], ...safeUpdateData
      } as Order
      await this.writeData(data)

      return data[index]
    })
  }


  //& delete
  async delete(id: string): Promise<Order | null> {
    return this.withLock(async () => {
      let data = await this.readData()
      const index = data.findIndex(or => or.orderId === id)
      // console.log(index)

      if (index === -1) {
        return null
      }

      const deletedOrder = data[index]
      data.splice(index, 1)
      await this.writeData(data)
      return deletedOrder as Order
    })
  }
}


export const order = new OrderService()

/*
console.log(await order.getById("5"))

order.create({
  customerName : 'abc',
  foodName : 'abc',
  price : 30,
  quantity : 1,
  address : 'dhaka'
})


console.log(await order.getById("2"))

order.update("1", {
  price: 300
})



order.delete("4")

*/





