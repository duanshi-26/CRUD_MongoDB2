const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');


const userModel = require('./models/user');
// forms parsing ke liye
app.use(express.json()); //is line se hum body ko json me parse karte hai because server ko json format me data chahiye hota hai
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

app.set('view engine', 'ejs'); 
app.use(express.static(path.join(__dirname, 'public'))); // static files serve karne ke liye

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/read', async (req, res)=>{
    const users =await userModel.find();
    res.render('read', {users});
})

app.post('/create', async (req, res) => {
    const {name, email, image} = req.body;

    let user = await userModel.create({
        name,
        email,
        image
    })
    res.redirect('/read');
})

app.get('/update/:id', async(req, res)=>{
    const user = await userModel.findById(req.params.id);
    res.render('update', {user});
})
app.post('/update/:id', async (req, res) => {
    const userId = req.params.id;
    const {name, email, image} = req.body;
    await userModel.findByIdAndUpdate(userId, {
        name,
        email,
        image
    }); 
    res.redirect('/read');
});
app.get('/delete/:id', async (req, res) => {
    const userId = req.params.id;
    await userModel.findByIdAndDelete(userId);
    res.redirect('/read');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});