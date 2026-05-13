//& all types

import { IncomingMessage, ServerResponse } from "node:http";


export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
export type Req = IncomingMessage
export type Res = ServerResponse

export interface Order {
  orderId: string 
  customerName: string
  quantity: number
  foodName: string
  price: number
  address: string
}

