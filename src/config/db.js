const mongoose = require('mongoose');

async function connectDatabase(){
    await mongoose.connect(process.env.DB_CONNECTION_STRING);
}

module.exports = connectDatabase;