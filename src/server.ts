import { createServer, Server } from "node:http";
import { routeHandler } from "./route/route";
import type { Req, Res } from "./type/type";

const server: Server = createServer((req: Req, res: Res) => {
  // console.log(req.url)
  routeHandler(req, res)
})

const PORT = 3000
server.listen(PORT, () => {
  console.log(`server is running port on ${PORT}`)
})