### lerning log 1
The first thing i needed to learn in node.js if i wanted to know how to make my project is to async and await. these concepts allow for tasks to be done in parallel without stopping other operations from happening. this is useful for my coding project because file operations can take a long amount of time and we don't want the whole system to be off while one is happening.

The second thing that i need to learn is file system operations (or fs) this helps with reading, copying, deleting, and writing files in node.js. with this I need to find out how to activate them with a button or context menu.

Event listeners who go wait for some specified event to trigger some code this is useful for buttons and other things which will have to respond to presses fast.

and the final thing is learning how to host the files in a browser and make the files display with html.

### lerning log 2

In this week i mostly learned about JSON.stringify which is a way to take outputs put them in files so that you can store the results for other programs. this would help my freedom project because i need a server side and a clinte side and i need to make sure that the clinte would be able get data from the server in large batchs.

I also learned some express and made a simple http requst that fetchs an html file.

### lerning log 3 

<h1>SKIPED BECAUSE MISSED DEADLINE</h1>

### lerning log 4

I had skiped the last but thats because i forgot to document what i had learned in that last one. here is the basce jist. i learned that i needed express for http calls which would help be cause doing raw http is <strong>PAINFUL</strong> second i might need somesort of database for the list of files and folders right now i am thinking on eather mongodb or MySQL i will get into these later. 

Right now we need to focas on express and ejs which is the rednerer i would guess is simlier to REACT, exsept in the ejs rednerer the syntax in as in html so we can do dynamic webpages with the syntax of html.

What i have learned from videos is that modern web devlopment has three main parts the command, the view and the model

<h4>Command</h4>

the command is the module that interprits the url that the user sent. so that way the program can ask for what ever it needs from the model. after it has gotten its info from the moddel it send the info the view which would genrate a webpage from the data and send it back to the command. where in that case the command will send that webpage to the user via http. also one thing i forgot to mention is that each module is only given what it needs so we can store file that are sensative but are are needed on server like a key or password.

<h4>The Viwer </h4>

The viwer is the thing that makes webpage and renders what is needed. the viewer we are useing is the ejs which just makes it easer because <strong>I AM NOT LEARNING SOMETHING ELSE</strong> (a bit aggresive but whatever)

<h4>The Model</h4>

The model is the database that stores the info. we keep this seprete so that way the user gets no info that they dont need or should not have. But again i dont know what data base i want to use for right now i wont say much about this. 

### What Have I've Changed About My Program

As you can see the folder full_stack_hell there is a diffrent structer to how i was doing it before which was nothing and me just randomly messing around. The reason this time is diffrent is that i am following totorials and they say this is usual layouts for your files. and have started to use ejs. 


### learning log 5

In this one i talk more about databases and how i will be using them. In the last learning log i said that i was conflicted on what database platform i was going to use, and i have disided on SQL which is needed because my files wont be stored in a database its gonna be stored in files that will have to be authnicated to accses some files, for this we will need SQL so that we can authnicate if the UUIDs are correct and that the person trying to acces the file 

<h4>How would we do this</h4>

As i explaned before modren websites are split into three parts that do there own thing. Here the model would hold the files (or at least show the file paths) but also the passwords or IDs that are needed to acces the files. so we should have an easer time with the model side of devlopment.

<h4>using mysql</h4>
To edit a database you can use the mysql console but this is clunky and doesnt work well when the database needs to change, like when a new user is added this is where sqltools come in they are a way to make SQL scriptble which is needed. the syntax of these are just the commands you would put into the mysql console, simiraler to how bash script are just commands that you can put in the bash console on linux (just a fun fact) which makes easy to use.

<h4>The Meat</h4>

Now we getting into the code that i have changed. first the thing is that i have added a mysql server running in the background. its preety jank in a codespace (i have to type in `sudo service mysql start` every time i reload my codespace) so the setup on a real server might be diffrent so these databases. and the databases arnt stored in a reguler file in your project but insted stored in the mysql application which would (from my understanding) make it harder to hack from the webpage or http requests. 

also in the routes dir of full_stack_hell you will see a new js file which will be our model script which handles which request goes where right now its pretty bare bones and doesnt intract with the main index.js and doesnt change how the webpage you get looks.

### learning log 6 

<h1></h1>
