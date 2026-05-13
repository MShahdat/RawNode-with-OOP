
import { resourceUsage } from "node:process";
import type { Order, Req, Res } from "../type/type";


export const extractRequestInfo = async <T>(req: Req) => {
  const params = req.url?.split('/').filter(Boolean) ?? []
  const body = req.method === "POST" || req.method === "PUT" || req.method === 'PATHCH' ? await bodyParse<T>(req) : null
  return {
    url: req.url ?? '/',
    params,
    method: req.method,
    body
  }
}



//& request body info
const bodyParse = <T>(req: Req): Promise<T | null> => {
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



//& input validation
export const isValidInfo = (body: any) => {
  return (
    typeof body?.customerName === 'string' &&
    typeof body?.address === 'string' &&
    typeof body?.foodName === 'string' &&
    typeof body?.price === 'number' &&
    typeof body?.quantity === 'number'
  )
}



//& type validation
export const typeValidate = (body: any) => {
  if (body.customerName !== undefined &&
      typeof body.customerName !== "string") return false;

  if (body.foodName !== undefined &&
      typeof body.foodName !== "string") return false;

  if (body.quantity !== undefined &&
      typeof body.quantity !== "number") return false;

  if (body.price !== undefined &&
      typeof body.price !== "number") return false;

  if (body.address !== undefined &&
      typeof body.address !== "string") return false;

  return true;
};