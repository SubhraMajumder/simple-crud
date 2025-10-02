const {Client} = require('pg')
const express = require('express')

const app = express()
app.use(express.json())

const con = new Client({
    host: "localhost",
    user: "postgres",
    port: 3000,
    password: "r123",
    database: "demodata"
})

con.connect().then(()=> console.log("Connected!"));

app.post('/post-data', (req, res) => {
    const {name, id} = req.body
    const insert_query = 'INSERT INTO demotable (name, id) VALUES ($1, $2)'
    con.query(insert_query, [name, id], (err, result) => {
        if(err){
            res.send(err)
        } else {
            console.log(result)
            res.send("POSTED DATA")
        }
    })
})

app.get('/get-data', (req, res) => {
    const fetch_query = 'SELECT * FROM demotable'
    con.query(fetch_query, (err, result) => {
        if(err){
            res.send(err)
        } else {
            res.send(result.rows)
        }
    })
})

app.listen(4000, ()=>{
    console.log("server is running...")
})