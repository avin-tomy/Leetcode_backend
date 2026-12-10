const validator = require('validator');

const validate = (data) => {
    const { emailId, password, firstName } = data;

    if (!firstName || String(firstName).trim().length < 3) {
        throw new Error('First name must be at least 3 characters');
    }

    if (!validator.isEmail(String(emailId || ''))) {
        throw new Error('Invalid email');
    }

    const strongPassword = validator.isStrongPassword(String(password || ''));
    if (!strongPassword) {
        throw new Error('Password must be strong (min 8 chars, upper, lower, number, symbol)');
    }
};

module.exports = validate;
