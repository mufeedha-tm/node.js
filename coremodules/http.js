const http = require('http')

http.createServer(function(req,res){
    res.write("hello node js")
    res.end()
}).listen(8000,()=>{
    console.log("Api running");
    
})