import http from "node:http"
import { jsonHandler } from "./middlewares/jsonHandler.js";

// Como o jsonHandler é assincrono, transformar a função em assincrona
async function listener(req, res) {
   await jsonHandler(req,res)
   console.log(req.body)
}

http.createServer(listener).listen(3000)