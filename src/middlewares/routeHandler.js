import { routes } from "../routes/index.js";

export function routeHandler(req,res) {
    // Usa o routes para percorrer com o find para encontrar a rota
    const route = routes.find((route) => {
        // verifica se o metodo e o path la dentro estão de acordo
        return route.method === req.method && route.path === req.url
    })

    if(route) {
        // se o metodo e o path estiverem ok, ele executa o controller
        return route.controller(req,res)
    }

    // Se não, retorna erro 404 NOT FOUND
    return res.writeHead(404).end("Not found!")
}