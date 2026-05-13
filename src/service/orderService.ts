import path from "node:path";
import type { Order } from "../type/type";
import fs from 'fs/promises'

//~ const dbPath = path.join(process.cwd(), "database/data.json")
const dbPath = path.join(process.cwd(), 'database', 'data.json')
// console.log(dbPath)



class OrderService {

  //& read order from database
  private async readData(): Promise<Order[]> {
    try {
      const data = await fs.readFile(dbPath, "utf-8")
      //~ console.log(JSON.parse(data))
      return JSON.parse(data)
    } catch (error) {
      return []
    }
  }



  //& write new order into databased order.
  private async writeData(data: Order[]) {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2))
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
  async create(order: Omit<Order, "orderId">) {
    const data = await this.readData()
    const newOrder: Order = {
      orderId: String(Date.now()),
      ...order
    }
    data.push(newOrder)
    await this.writeData(data)
    return newOrder
  }



  //& update
  async update(id: string, updateData: Partial<Omit<Order, "orderId">>): Promise<Order | null> {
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

    const { orderId : string, ...safeUpdateData } = updateData as Partial<Order>

    data[index] = {
      ...data[index], ...safeUpdateData
    } as Order
    await this.writeData(data)

    return data[index]
  }


  //& delete
  async delete(id: string): Promise<Order | null> {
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
  }
}


export const order = new OrderService()

// console.log(await order.getById("5"))

// order.create({
//   customerName : 'abc',
//   foodName : 'abc',
//   price : 30,
//   quantity : 1,
//   address : 'dhaka'
// })


// console.log(await order.getById("2"))

// order.update("1", {
//   price: 300
// })



// order.delete("4")






