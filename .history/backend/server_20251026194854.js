const express = require('express');
const cors = require('cors');

app.use(cors({
    origin:"http://localhost:5173"
}))

const PORT = 3000;
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.listen(PORT,()=>{
    console.log(`Connection established on http://localhost:3000`);
});