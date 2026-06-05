// require('dotenv').config({path:'./env'});
import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import {DB_NAME}from './constants.js';
import connectDB from './db/index.js';
// import express from 'express';
// const app = express();

dotenv.config({
    path:'./env'
})



connectDB();


/*
(async()=>{
try{
await mongoose.coonect(`${process.env.MONGODB_URL}/${DB_NAME}`)
app.on("error",(error)=>{
    console.log("Error in connecting to the database",error)
    throw error
})

    applisten(process.env.PORT,()=>{
        console.log(`Server is running on port ${process.env.PORT}`)
    })

}
catch(error){
console.error("ERROR:",error)
throw err
}

})()
*/