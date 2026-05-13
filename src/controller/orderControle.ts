//& all order route will be controll from this file


//* @CHALLANGE: centralize error formatting (SOLVED)
//* @CHALLANGE: request body validation and return `400` for invalid payloads (SOLVED)
//* @CHALLANGE: centralize error formatting (SOLVED)



import { order } from "../service/orderService";
import type { Order, Req, Res } from "../type/type";
import { extractRequestInfo, isValidInfo, typeValidate } from "../utility/bodyParse";
import { errorResponse, invalidResponse, notFoundResponse, successResponse } from "../utility/sendResponse";

export const orderController = async (req: Req, res: Res) => {

  const { url, params, method, body } = await extractRequestInfo(req)
  // console.log(url, params)
  const id = params[1] as string;

  try {
    if (method === 'GET' && url === '/orders') {
      const orders = await order.get()
      if (orders.length === 0) {
        return notFoundResponse(res)
      }
      return successResponse(res, 'All orders retrive successfully', orders)
    }

    else if (method === 'GET' && id !== null) {
      const orde = await order.getById(id)
      if (!orde) {
        return notFoundResponse(res)
      }
      return successResponse(res, 'Order retrive successfully', orde)
    }

    else if (method === "POST" && body && url === '/orders') {
      const newOrder = await order.create(body as any)

      if (!isValidInfo(body)) {
        return invalidResponse(res, 'invalid informaiton! please give all information')
      }
      return successResponse(res, 'Order created successfully', newOrder)
    }

    else if (method === 'PUT' && body) {
      const updateOrder = await order.update(id, body)
      // console.log(updateOrder)
      // console.log(body)

      if (!typeValidate(body)) {
        return invalidResponse(res, 'invalid informaiton! please give all information')
      }

      if (!updateOrder) {
        return notFoundResponse(res)
      }
      return successResponse(res, 'Order updated successfully', updateOrder)
    }

    else if (method === 'DELETE' && id !== null) {
      const delteOrder = await order.delete(id)
      // console.log(delteOrder)
      if (!delteOrder) {
        return notFoundResponse(res)
      }
      return successResponse(res, `Order id '${id}' deleted successfully`, delteOrder)
    }
    return notFoundResponse(res)
  }

  catch (error) {
    const msg = error instanceof Error ? error.message : 'server error!';
    errorResponse(res, msg)
  }

}

