

import type { Order, Req, Res } from "../type/type";


//& success response
export const successResponse = <T> (res : Res, message : string, data : T) => {

  const response = {
    success : true,
    message,
    statusCode : 200,
    data
  }

  res.writeHead(200, {'content-type': 'application/json'})
  res.end(JSON.stringify(response))
}



//& Invalid information response
export const invalidResponse = <T> (res : Res, message : string) => {

  const response = {
    success : false,
    message,
    statusCode : 400,
  }

  res.writeHead(400, {'content-type': 'application/json'})
  res.end(JSON.stringify(response))
}



//& Internal server error response
export const errorResponse = <T> (res : Res, message : string) => {
  const response = {
    success : false,
    message,
    statusCode : 500,
  }

  res.writeHead(500, {'content-type': 'application/json'})
  res.end(JSON.stringify(response))
}


//& not found response
export const notFoundResponse =(res : Res) => {

  const response = {
    success : false,
    message : 'Not found!',
    statusCode : 404
  }

  res.writeHead(404, {'content-type': 'application/json'})
  res.end(JSON.stringify(response))
}


