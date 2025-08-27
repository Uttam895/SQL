const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express=require("express");
const app=express();
const port=8080;

const { v4: uuidv4 } = require('uuid');
const path=require("path");
const methodOverride=require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));



const connection = mysql.createConnection({
  host     : "localhost",
  user     : "root",
  database:"Delta_App",
  password : "BlankCheque300000"
});
// let q="INSERT INTO user (id,usename,email,password)  VALUES ?";
// let users=[["1455","1237_username","useEE@gmail.com","5698"],["1489","145_NEWUSER","NEWuSER@GMAIL.COM","897"]];
// let data=[];

// let getRandomUser=()=> {
//   return [
//      faker.string.uuid(),
//      faker.internet.username(), 
//      faker.internet.email(),
//      faker.internet.password(),
//   ];
// }
// for(let i=1;i<=100;i++){
//    data.push(getRandomUser());
// }

// try{
//     connection.query(q,[data],(err,result)=>{
//     if (err) throw  err;
//     console.log(result);
 
// });
// }
// catch(err){
//     console.log(err);
// }

// connection.end();


// connection.end();

// let q="INSERT INTO user (id,usename,email,password)  VALUES (?,?,?,?)";
// let newUser=["0000","Hari Bahadur Rai","Hari@gamil.com","1111"];

// try{
//     connection.query(q,newUser,(err,result)=>{
//     if (err) throw  err;
//     console.log(result);
 
// });
// }
// catch(err){
//     console.log(err);
// }

// connection.end();



app.get("/",(req,res)=>{
    let q=` SELECT COUNT(*) FROM USER`;

   try{
    connection.query(q,(err,result)=>{
    if (err) throw  err;
    let count=result[0]['COUNT(*)'];
    res.render("home.ejs",{count});
 
    });
    }
   catch(err){
    console.log(err);
    res.send("some error in the Data base");
    }
  
   }); 

  app.get("/user",(req,res)=>{
    let q=`SELECT * FROM USER`
       try{
    connection.query(q,(err,user)=>{
    if (err) throw  err;
    res.render("user.ejs",{user});
 
    });
    }
   catch(err){
    console.log(err);
    res.send("some error in the Data base");
    }

  });

  app.get("/user/:id/edit",(req,res)=>{
    let id=req.params.id;
    let q=`SELECT * FROM USER WHERE  id='${id}'`;
    try{
    connection.query(q,(err,result)=>{
    let user=result[0];
    if (err) throw  err;
    res.render("edit.ejs",{user});
 
    });
    }
   catch(err){
    console.log(err);
    res.send("some error in the Data base");
    }
  });

app.patch("/user/:id",(req,res)=>{
      let id=req.params.id;
      let {password: formpass, usename: newuser}=req.body;
    let q=`SELECT * FROM USER WHERE  id='${id}'`;
    try{
    connection.query(q,(err,result)=>{
    let user=result[0];
    if(formpass != user.password){
      res.send("WRONG PASSWORD");
    }
    else{
     let q2=`UPDATE user SET usename='${newuser}' WHERE id='${id}'`;
      connection.query(q2,(err,result)=>{
        if(err) throw err;
        res.redirect("/user");
      });

    }
    });
    }
   catch(err){
    console.log(err);
    res.send("some error in the Data base");
    }
});

app.get("/user/newUser",(req,res)=>{
  res.render("newUser.ejs");
});

app.post("/user",(req,res)=>{
  // let id=uuidv4();
  let {id,email,usename,password}=req.body;
 let q=`INSERT INTO user (id,email,usename,password)VALUES(?,?,?,?)`;
 let values=[id,email,usename,password];
 connection.query(q,values,(err,result)=>{
if(err) throw err;
res.redirect("/user");
 });
});

app.get("/user/:id/delete",(req,res)=>{
  let id=req.params.id;
  let q=`SELECT * FROM  user WHERE id='${id}'`;
  try{
    connection.query(q,(err,result)=>{
      let user=result[0];
      if(err) throw err;
      res.render("delete.ejs",{user});
    });
  }
  catch{
    console.log(err);
    res.send("some error in the database");
  }
});

app.delete("/user/:id",(req,res)=>{

    let id=req.params.id;
    let {password: formpass, email: formemail}=req.body;
    let q=`SELECT * FROM USER WHERE  id='${id}'`;
    try{
    connection.query(q,(err,result)=>{
    let user=result[0];
    if(formpass != user.password || formemail !=user.email){
      res.send("WRONG PASSWORD & EMAIL");
    }
    else{
     let q2=`DELETE FROM user WHERE id='${id}'`;
      connection.query(q2,(err,result)=>{
        if(err) throw err;
        res.redirect("/user");
      });

    }
    });
    }
   catch(err){
    console.log(err);
    res.send("some error in the Data base");
    }
})

app.listen(port,(req,res)=>{
    console.log(`listening to the port ${port}`);
});




// console.log(getRandomUser());