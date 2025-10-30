const db = require('../database/db.js');
const bcrypt = require('bcrypt');

const PostSignup = (req,res)=>{
    const { fullname, email, phone_number, password, date_of_birth } = req.body.userdata;


    if(!fullname||!email||!phone_number||!password||!date_of_birth){
        return res.json({msg:"All field mendatory"});
    }

    bcrypt.hash(password,10,(err,hash)=>{
        if(err) return res.json({msg:"Not Hashing Password"});
        else{
            const query = 'insert into user (fullname,email,phone_number,password,dob) values (?,?,?,?,?)';
            const data = [fullname,email,phone_number,hash,date_of_birth];

            db.query(query,data,(err,result)=>{
                if(err) return res.json({msg:"Query is not working"});
                else{
                    res.json({msg:"Successfully Saved"})
                }
            })
        }
    })
}

const PostLogin = (req,res)=>{
    const {username,password} = req.body.logindata;

    if(!username||!password){
        res.json({msg:"Username & Password should not empty"})
    }

    const query = 'select username from user where username=?';
    db.query(query,[username],(err,result)=>{
        if(err) return res.json({msg:"Query is not correct"});
        else{
            const user = result[0];
            const hash = user.password;

            bcrypt.compare(password,hash,(err,check)=>{
                if(err) return res.json({msg:"Not Compare properly"});
                if(!check){
                    res.json({msg:"Not matched password"})
                }
                else{
                    res.json({msg:"Successfully Login"});
                }
            })
        }
    })
}

module.exports = {PostSignup,PostLogin};