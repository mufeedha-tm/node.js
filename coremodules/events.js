
const EventEmitter = require('events')    //event create cheyth store cheyyum
const eventEmitter =new EventEmitter()      //aadyam create cheytha event call


eventEmitter.on('greet',(name)=>{
console.log(`hello : ${name}`);
})

eventEmitter.emit("greet",'mufii')

