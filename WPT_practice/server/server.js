const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "college"
});

db.connect((err)=>{
    if(err){
        console.log(err);
    }else{
        console.log("Mysql Connected");
    }
});

app.get("/students", (req, res) =>{
    const sql = "SELECT * FROM students";

    db.query(sql, (err, result)=>{
        if(err){
            console.log(err);
        }
        else{
            res.send(result);
        }
    });
});

app.post("/addStudent", (req, res)=>{
    const {name, address} = req.body;

    const sql = "INSERT INTO students(name, address) VALUES (?, ?)";

    db.query(sql, [name, address], (err, result)=>{
        if(err){
            console.log(err);
        }
        else{
            res.send("Student Added Successfully");
        }
    });
});

app.delete("/deleteStudent/:id", (req, res)=>{
    const id = req.params.id;

    const sql = "DELETE FROM students WHERE id=?";

    db.query(sql, [id],(err, result)=>{
        if(err){
            console.log(err);
        }else{
            res.send("Student Deleted");
        }
    });
});

app.put("/updateStudent/:id", (req, res) =>{
    const id = req.params.id;

    const {name, address} = req.body;

    const sql = "UPDATE students SET name =?, address =? WHERE id = ?";

    db.query(sql,  [name, address, id], (err, result)=>{
        if(err){
            console.log(err);
        }
        else{
            res.send("Student updated");
        }
    });
});


app.listen(5000, ()=>{
    console.log("Server in running on port 5000");
})