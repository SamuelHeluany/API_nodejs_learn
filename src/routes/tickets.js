import { create } from "../controllers/tickets/create.js"

export const tickets = [
    {
        method: "POST",
        path: "/tickets",
        // aqui passado a função create que foi criada no controller
        controller: create,      
    }
]