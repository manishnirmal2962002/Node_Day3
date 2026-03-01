
// console.log("Hllo node js.....!!")
// console.log(thiscode .console)


//-------------------------------------------------------------------------------------------------
// const http = require("http");
// const server = http.createServer((req,res)=>{
//     res.write("server is start")
//     res.end()
// })
// server.listen(3000,()=>{
//     console.log("server is running port 3000")
// })


//---------------------(Simple server create by node)----------------------------------------------

// const http = require("http");                         //code module ka non-global hai.
// const server = http.createServer((req,res)=>{
//     res.end("hello form node")
// })
// server.listen(3000,()=>{
//     console.log("server is running port 3000")
// })


//------------------Not create a variable---------------------------------------------------------------------
//  const http = require("http");                         //code module ka non-global hai.
// http.createServer((req,res)=>{
//     res.end("hello form node")
// })
// .listen(3000,()=>{
//     console.log("server is running port 3000")
// })


//--------parametrized route
//-------------(multiple url is access the server)----------------------------------------------

// const http = require("http");
//  http.createServer((req,res)=>{
//     if(req.url === "/"){
//     res.write("Welcome to Home Page");
//     }
//     else if(req.url === "/about"){
//     res.write("This is about Page");
//     }
//     else if(req.url === "/contact"){
//     res.write("This is contact Page");
//     }
//     else if(req.url === "/services"){
//     res.write("This is services Page");
//     }
//     else if(req.url === "/blog"){
//     res.write("Blog Page");
//     }
//    else if(req.url === "/help"){
//     res.write("Help Page");
//     }
//     else{
//         res.write("404 Page Not Found");
//     }
//     res.end();
// })
// .listen(3000);
// console.log("server running is port 3000");


//-----------------------------User Dynamic Code (create the server)------------------------------------------------------

// const http = require("http");
//  http.createServer((req,res)=>{

//     //check url starts with user
//     if(req.url.startsWith("/user/")){

//         //number nikal lo
//     const id = req.url.split("/")[2]
//     res.write("user id is" + id)
//     }
//     else{
//         res.write("Page Not found")
//     }
//     res.end()
// }).listen(3000)
// console.log("server running is port 3000");


//----------------------------Node start 2 se hoti hai-----------------------------------------------------------------------------------
// console.log(process);
// console.log(process.argv)                  //ye console ek package hai(ye package global hai hame isme kuch install nahi karana padatha hai)
// console.log(process.argv[2])
// console.log(process.argv[3])

// let num1 = Number(process.argv[2]);
// let num2 = Number(process.argv[3]);
// let sum = num1+num2;
// console.log(sum)


// let [,,a,b] = process.argv
// let sum = Number(a)+Number(b)
// console.log(sum)

//============================(08/02/2026)===========================================================================================

// console.log(__dirname);                   //kiss folder ke andhar ho vo batata hai.
// console.log(__filename);                  //kiss folder ke andhar ho vo batata hai & with file name.

// const fs = require('fs');
// const path = require('path');                     //Path ek module hai
//  const pathDir = path.join(__dirname,"curd");
//  const filePath = `${pathDir}/demo5.txt`
//  console.log(filePath);
// fs.writeFileSync(filePath,"this is crud")
//         //Error hai abhi



//=============================(14/02/2026)=====================================================================================================

// const fs = require("fs");

// fs.writeFile("data.txt", "Hello from Node.js", (err) => {
//   if (err) {
//     console.log("Error:", err);
//   } else {
//     console.log("File created and content written!");
//   }
// });

//-------------------------------------------------------------------------------------------------------------------------------------

// const fs = require('fs')
// const path = require('path')
// const filename = process.argv[2]
// const content = process.argv[3]
// const pathDir = path.join(__dirname,"crud");
// const filepath = `${pathDir}/${filename}`
// console.log(filepath);
// fs.writeFileSync(filepath,content)

//------------------------------------create a write---------------------------------------------------------
// const fs = require('fs')
// const path = require('path')
// const filename = process.argv[2]
// const pathDir = path.join(__dirname,"crud");
// const filepath = `${pathDir}/${filename}`
// console.log(filepath);
// fs.writeFileSync(filepath,content)
// fs.readFile(filepath,'utf8',(err,item)=>{
//     console.log(item)
// })

//-------------------------Check the even or odd number-----------------------------------------------------------------------------------

// const num = process.argv[2];                             //string create karta hai

// if (!num) {
//   console.log("Please enter a number");
//   return;
// }

// if (num % 2 === 0) {
//   console.log("Even Number");
// } else {
//   console.log("Odd Number");
//}

//------------------------Print the table---------------------------------------------------------------------------------
//  const num = Number(process.argv[2]);  
//  for(let i=1; i<=10; i++)
//  {
//     console.log(`${num} x ${i}= ${num*i}`)
//  }

//------------------------------------create the username  & password---------------------------------------------------------------------

// const username = process.argv[2];  
// const password = process.argv[3];  

// if(username === "admin" && password === "1234" )
// {
//     console.log("Login Successfully")
// }else{
//     console.log("Invalid credentials")
// }

//======================(21/02/2026)================================================================================================

// const http = require('http');

// http.createServer((req, resp) => {
//     resp.writeHead(200, { 'Content-Type': 'application/json' });

//     const data = {
//         name: "Manish",
//         email: "manish.com"
//     };

//     resp.write(JSON.stringify(data));
//     resp.end();
// }).listen(3000);

// console.log("Server running on port 3000");

//----------------------------------------------------------------------------------------------

// const http = require('http');
// const data = require('./data');

// http.createServer((req, resp) => {
//     resp.writeHead(200, { 'Content-Type': 'application/json' });

//     resp.write(JSON.stringify(data));
//     resp.end();
// }).listen(3000);

// console.log("Server running on port 3000");



//--------------By using the exprees js--------------------------------------------------

// const express = require("express")
// const app = express()  

// app.get('/',(req,res)=>{
// res.send("hello form home page")
// })  

// app.get('./about',(req,res)=>{
// res.send("hii this about")
// })  

// app.get('./help',(req,res)=>{
// res.send("hii this help")
// })    
// app.listen(4000,()=>{
//         console.log("server start........!!")
// })   

//-----------------------------------------------------------------------------------------------------

// const express = require("express")
// const app = express()  

// app.get('/',(req,res)=>{
// console.log(req.query)
// console.log("data send by broweser",req.query.age)
// response.send("hii, this is home page",+req.query.age)
// })  

// app.get('/about',(req,res)=>{
// res.send("hii this about page")
// })  

// app.get('/help',(req,res)=>{
// res.send("hii this help page")
// })    
// app.listen(4000,()=>{
//         console.log("server start........!!")
// })   


//----------------------------------------------------------------------------

const express = require('express')
const app = express()  

app.get('/',(req,resp)=>{
console.log(req.query)
console.log("data send by broweser",req.query.age)
resp.send("hii, this is home page",+req.query.age)
})  

app.get('/about',(req,res)=>{
res.send("<h2>hii this about page</h2>")
})  

app.get('/help',(req,res)=>{
res.send(`<input type = "text" placeholder = "enter your name"/>
        <button>click</button>`)
})    
app.listen(4000,()=>{
        console.log("server start........!!")
})   


//===========================(22/02/2026)=============================================================================================

