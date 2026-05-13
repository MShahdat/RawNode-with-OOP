//& all order route will be controll from this file

import { order } from "../service/orderService";
import type { Order, Req, Res } from "../type/type";
import { extractRequestInfo, sendResponse } from "../utility/sendResponse";

export const orderController = async (req: Req, res: Res) => {
  // console.log(req.url)

  const { url, params, method, body } = await extractRequestInfo(req)
  // console.log(url)
  // console.log(params)
  const id = params[1] as string;
  // console.log(id)

  try {
    if (method === 'GET' && url === '/orders') {
      const orders = await order.get()
      if (orders.length === 0) {
        return sendResponse(res, 404, false, 'Order not found!', null)
      }
      return sendResponse(res, 200, true, 'All orders retrive successfully', orders)
    }

    else if (method === 'GET' && id !== null) {
      const orde = await order.getById(id)
      //  console.log(orderId);
      if (!orde) {
        return sendResponse(res, 404, true, `Order id '${id}' not found!`, null)
      }
      return sendResponse(res, 200, true, 'Order retrive successfully', orde)
    }

    else if (method === "POST" && body && url === '/orders') {
      const newOrder = await order.create(body as Order)
      return sendResponse(res, 201, true, 'Order created successfully', newOrder)
    }

    else if (method === 'PUT' && body) {
      const updateOrder = await order.update(id, body as Order)
      // console.log(updateOrder)
      if(!updateOrder){
      return sendResponse(res, 404, false, 'Order not found', updateOrder)
      }
      return sendResponse(res, 200, true, 'Order updated successfully', updateOrder)
    }

    else if (method === 'DELETE' && id !== null) {
      const delteOrder = await order.delete(id)
      // console.log(delteOrder)
      if (!delteOrder) {
        return sendResponse(res, 404, true, `Order id '${id}' not found!`, null)
      }
      return sendResponse(res, 200, true, `Order id '${id}' deleted successfully`, delteOrder)
    }
    sendResponse(res, 404, false, 'order not found', null)
  
  } 
  catch (error) {
    const msg = error instanceof Error ? error.message : 'server error!';
    sendResponse(res, 500, false, msg, null )

  }

}

