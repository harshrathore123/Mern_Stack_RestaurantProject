const express = require('express');
const cors = require('cors');
const db = require('../database/db.js');
const PORT = 3000;
const app = express();

app.use(cors({
    origin:"http://localhost:5173"
}))
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.listen(PORT,()=>{
    console.log(`Connection established on http://localhost:3000`);
});