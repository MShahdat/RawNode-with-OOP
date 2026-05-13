//& all the route will be handle from this file

import { orderController } from "../controller/orderControle"
import type { Req, Res } from "../type/type"
import { notFoundResponse, successResponse } from "../utility/sendResponse"

export const routeHandler = (req: Req, res: Res) => {
  const url = req.url ?? '/'
  
  if(url === '/'){
    successResponse(res, 'Welcome to root route', null)
  }
  
  else if(url?.startsWith('/orders')){
    orderController(req, res)
  }

  else{
    return notFoundResponse(res)
  }
}