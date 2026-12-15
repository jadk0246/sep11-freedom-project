const mysql = require('mysql2')
// import mysql from "mysql2"

const pool = mysql.createPool({
    host: '127.0.0.1',
    user: "jad",
    password: "mysql",
    database: "test_db"
}).promise()
// this is wrong seach up why it is.
async function run (){
    try{
        const [row, fill] = await pool.query('select * from test;')
        console.log(row);
        return row;
    }
    catch (err){
        console.log("sorry bro")
        console.error(err)
    }
    finally {
        await pool.end();
    }
    
}


run()



// SHOW TABLES FROM your_database_name;