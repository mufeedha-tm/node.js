// console.log("Hello Node js");

const fs = require('fs')

// fs.mkdir('myFolder', (err) => {
//     if(err) throw err;
//     console.log("folder created");
    
// })

// fs.writeFile('myFolder/text.txt', "Hello node js",(err)=>{
//     if(err) throw err
//     console.log("data added");
    
// })

// fs.appendFile('myFolder/text.txt',"\nHello Express js",(err)=>{
//     if(err) throw err;
//     console.log("data updated");
    
// })

// fs.readFile('myFolder/text.txt', 'utf8', (err,data)=>{
//     if(err) throw err;
//     console.log(data);
    
// })

// fs.unlink('myFolder/text.txt',(err)=>{
//     if(err) throw err
//     console.log("file deleted");
    
// })


fs.rmdir('myFolder',(err)=>{
    if(err) throw err
    console.log("folder deleted");
    
})



