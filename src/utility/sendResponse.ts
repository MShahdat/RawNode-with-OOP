
import type { Req, Res } from "../type/type";

export const sendResponse = <T> (res : Res, statusCode : number, success : boolean, message : string, data? : T) => {

  const response = {
    success,
    message,
    statusCode,
    data
  }

  res.writeHead(statusCode, {'content-type': 'application/json'})
  res.end(JSON.stringify(response))
}



export const extractRequestInfo = async <T> (req: Req) => {
  const params = req.url?.split('/').filter(Boolean) ?? []
  const body = req.method === "POST" || req.method === "PUT" || req.method === 'PATHCH' ? await bodyParse<T>(req) : null
  return {
    url: req.url ?? '/',
    params,
    method: req.method,
    body
  }
}




const bodyParse = <T> (req: Req) : Promise<T | null> => {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on("data", (chunk) => {
      body += chunk;
    })
    req.on("end", () => {
      try {
        resolve(JSON.parse(body))
      } catch (error) {
        reject(error)
      }
    })
  })
}