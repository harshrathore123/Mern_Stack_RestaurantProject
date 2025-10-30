const mysql = require('mysql2');

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"harsh@aA1234",
    database:"wdr_1365_template"    
});

db.connect((err)=>{
    if(err) console.log(`Error: ${err}`);
    else console.log(`Connected Successfully`);
})

module.exports = db;