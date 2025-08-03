const express=require('express');
const mysql=require('mysql2');
const app=express();

app.use(express.json());

app.get('/',(req,res)=>{
    console.log('hello world')
    res.send('hello world')
})


app.listen(4000,()=>{
    console.log('server is running on 4000')
})