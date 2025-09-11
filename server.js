//npm init
// instalar a bibliote express
//npm i express
//"type": "module",
//execute node server.js para ver a respota
// baixar a extensão thunder client para ver a resposta no terminal
//http://localhost:3000/users
//node --whatch server.js para reiniciar o server automaticamente
import express, { request, response } from 'express'
const app = express()

//criar usuário
const users = [] //lista de usuários
app.post('/users',(request, response)=>{
    //console.log(request)

    //request.send('Ok')
})
app.get('/users', (request, response)=>{
    response.send('Olá Mundo');
})
app.listen(3000)