//npm init
// instalar a bibliote express
//npm i express
//"type": "module",
//execute node server.js para ver a respota
// baixar a extensão thunder client para ver a resposta no terminal
//http://localhost:3000/users
//teste
//node --whatch server.js para reiniciar o server automaticamente
import express, { request, response } from 'express'
const app = express()
app.use(express.json())// faz o express usar o JSON
//criar usuário
const users = [] //lista de usuários
app.post('/users',(request, response)=>{
    //console.log(request.body)
    users.push(request.body)
    request.send('Ok, tudo certo')
})
app.get('/users', (request, response)=>{
    response.json(users)
})
app.listen(3000)
