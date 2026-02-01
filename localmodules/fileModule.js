const fs = require('fs')

function create(){
    
    fs.mkdir('myFolder',(err)=>{
        if(err) throw err
        console.log('data add');
    
    })
}

function write(){ 
   fs.writeFile('myFolder/text.txt','Hello nodejs',(err)=>{
       if(err) throw err
       console.log('data add');
       read()

   })
}

function read(){
    fs.readFile('myFolder/text.txt', 'utf8',(err, data) => {
    if (err) throw err
    console.log(data);

})
}

module.exports = {create,write,read}


// -----------in the case of not work read properly use async await-------
// const fs = require('fs/promises');

// async function create() {
//     try {
//         await fs.mkdir('newFolder', { recursive: true });
//         console.log('Folder created');
//     } catch (err) {
//         console.error(err);
//     }
// }

// async function write() {
//     try {
//         await fs.writeFile('newFolder/text.txt', 'Hello nodejs');
//         console.log('Data written');
        // await read();
//     } catch (err) {
//         console.error(err);
//     }
// }

// async function read() {
//     try {
//         const data = await fs.readFile('newFolder/text.txt', 'utf8');
//         console.log(data);
//     } catch (err) {
//         console.error(err);
//     }
// }

// module.exports = { create, write, read };