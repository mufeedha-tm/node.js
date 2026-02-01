// const url = require('url')

// const result = url.parse('https://account.mongodb.com:4000/account/login',true)
// console.log(result.hostname);
// console.log(result.pathname);
// console.log(result.protocol);
// console.log(result.port);


const myUrl = new URL('https://example.com/test?user=mufeedha')
console.log(myUrl.hostname);
console.log(myUrl.search);
console.log(myUrl.searchParams);

