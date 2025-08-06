const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/CRUD_MongoDB2', {
    useNewUrlParser: true})
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    image: {
        type: String,   
        required: true
    }
});

module.exports = mongoose.model('User', userSchema);