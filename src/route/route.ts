//& all route will be handle from this file

import { orderController } from "../controller/orderControle"
import type { Req, Res } from "../type/type"
import { sendResponse } from "../utility/sendResponse"

export const routeHandler = (req: Req, res: Res) => {
  const url = req.url ?? '/'
  
  if(url === '/'){
    sendResponse(res, 200, true, 'Wellcome to root route', null)
  }
  else if(url?.startsWith('/order')){
    orderController(req, res)
  }
  else{
    sendResponse(res, 404, false, 'Not found!', null)
  }
}