# Entry 2
##### 12/18/26

<h1> Changing things  </h1>

I said at the beginning of this project that i would be making a google drive copy with authentication and all, with this i need tried and tried but now i admit i might be a lette over my head and i need to start small. So as a toned down version of my idea I'm gonna make a notes app that also has authentication, this is still hard to do as i still have to learn how to render `.md` files and learn the rest of mySQL. but it will be much easier to host on a server and build as i dont need to render mulitble file types.

I might come back to the idea of a google drive copy once i have the general structure of my program down. until then i want to start off small.

<h1> the basic structure of modern websites </h1>

while in the old days of the internet you could get by with html and css, and some js. but to make something that save what the user has done, dynamically change to what the user puts in, a true webapp. you need a different structure with most of the code being javascript.

First the program is separated into 3 parts that communicate separately to each other. Each does an essential task that help the whole website feel intractable and like a real app.

<h4>The Command</h4>

The command is the module that interprits the url that the user sent. so that way the program can ask for what ever it needs from the model. after it has gotten its info from the moddel it send the info the view which would genrate a webpage from the data and send it back to the command. where in that case the command will send that webpage to the user via http. also one thing i forgot to mention is that each module is only given what it needs so we can store file that are sensative but are are needed on server like a key or password.

<h4>The Viwer </h4>

The viwer is the thing that makes webpage and renders what is needed. the viewer we are useing is the ejs which just makes it easer because <strong>I AM NOT LEARNING SOMETHING ELSE</strong> (a bit aggresive but whatever)

<h4>The Model</h4>

The model is the database that stores the info. we keep this seprete so that way the user gets no info that they dont need or should not have. But again i dont know what data base i want to use for right now i wont say much about this. 

<h1> MYSQL  </h1>

The thing that will serve as our Model or database that would save all of our users info like passwords or who they are. this would help with separating user info so that people can only access their own data. 

MYSQL databases hold data in tables 

```
+----+-------+----------------------+
| id | title | info                 |
+----+-------+----------------------+
|  1 | test  | this is a test       |
|  2 | test  | this is another test |
+----+-------+----------------------+

```

Tables when created can be customised like adding an incrementing id  `id INT primary key auto_increment,` these are tags that tell how an entry in a table should behave so that it is in a structured way. this is how you create a table like the one above.

```
create table IF NOT EXISTS test (
    id INT primary key auto_increment,
    title varchar(255) not null,
    info varchar (255) not null
);
```  

But we still need to access the table and change its contents on the fly this is where we use the `mysql2` node.js lib module which integrates mysql with js and allows change create and remove entries in a mysql database. 

```
const mysql = require('mysql2')
// import mysql from "mysql2"

const pool = mysql.createPool({
    host: '127.0.0.1',
    user: "jad",
    password: "mysql",
    database: "test_db"
}).promise()

async function run (){
    try{
        const [row, fill] = await pool.query('select * from test;')           //get all entrys in table
        console.log(row);          //print all the info ,remove metadata
        return row;
    }
    catch (err){                        //if there is an error in reading table
        console.log("sorry bro")
        console.error(err)
    }
    finally {
        await pool.end();
    }
    
}


run()



// SHOW TABLES FROM your_database_name;
```

Right now all this code does is read from the mysql table and console.log it. but if we wanted to add an entry all we would have to do is write this line of code `INSERT INTO test (title, info) VALUES ('making things', 'a cake');`

and now if we print the table again we get 

```
+----+---------------+----------------------+
| id | title         | info                 |
+----+---------------+----------------------+
|  1 | test          | this is a test       |
|  2 | test          | this is another test |
|  3 | making things | a cake               |
+----+---------------+----------------------+
```

So if a user wanted to add a note all we would have to do is 

`INSERT INTO test (title, info) VALUES (${usertitle}, '${userinfo}')`

and fetch those vars from the command. so that we have something that can make calls to the server store info. next time around im gonna to make the view work and display what the model has stored so that way the webpage we fetch to the user is truly dynamic.  






[Previous](entry01.md) | [Next](entry03.md)

[Home](../README.md)
