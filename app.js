const { Socket } = require('dgram')
const express = require('express')
const path=require ('path')
// const { Socket } = require('socket.io')
const app = express()
const PORT= process.env.PORT || 4000
const server=app.listen(PORT,()=>console.log(`server on port ${PORT}`))
const io= require('socket.io')(server)
app.use(express.static(path.join(__dirname,'public')))

io.on('connection',(Socket)=>{
    console.log(Socket.id)
})