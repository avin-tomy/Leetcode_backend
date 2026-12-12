// Bootstrap the first admin account (registerAdmin requires an existing admin).
//
//   Promote an existing user:   npm run create-admin -- you@example.com
//   Create a new admin:         ADMIN_PASSWORD='Str0ng!Pass' npm run create-admin -- you@example.com "First"
//
// The password is read from the environment so it doesn't end up in shell history.
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../src/models/user');
const validate = require('../src/utils/validate');

const main = async () => {
    const [emailArg, firstName] = process.argv.slice(2);
    if (!emailArg) {
        console.error('Usage: npm run create-admin -- <email> [firstName]   (set ADMIN_PASSWORD to create a new user)');
        process.exit(1);
    }
    if (!process.env.DB_CONNECTION_STRING) {
        console.error('DB_CONNECTION_STRING is not configured');
        process.exit(1);
    }
    const emailId = emailArg.toLowerCase().trim();

    await mongoose.connect(process.env.DB_CONNECTION_STRING);
    try {
        const existing = await User.findOne({ emailId });
        if (existing) {
            existing.userType = 'admin';
            await existing.save();
            console.log(`Promoted ${emailId} to admin.`);
            return;
        }

        const password = process.env.ADMIN_PASSWORD;
        if (!password || !firstName) {
            console.error(`No user with email ${emailId}. To create one, pass a first name and set ADMIN_PASSWORD.`);
            process.exitCode = 1;
            return;
        }
        validate({ emailId, password, firstName });
        await User.create({
            firstName,
            emailId,
            password: await bcrypt.hash(password, 10),
            userType: 'admin',
        });
        console.log(`Created admin ${emailId}.`);
    } finally {
        await mongoose.disconnect();
    }
};

main().catch((err) => {
    console.error('create-admin failed:', err.message);
    process.exit(1);
});
