import express from "express"
import helmet from "helmet"
import path from "path"


const server = express()

server.use(helmet()) // protege o backend http
server.use(express.json()) // habilita leitura de json
server.use(express.urlencoded({ extended: true})) // suporte a formulários
server.use(express.static(path.join(__dirname, "../public"))) //acesso a arquivos estáticos



server.get("/", (req, res) => {
let nome = "John"
let idade = 22
res.json({nome , idade})
})


server.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000/")
})