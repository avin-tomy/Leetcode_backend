const validator = require('validator');

const validate = (data) => {
    const { emailId, password, firstName, lastName } = data;

    // Reject arrays/objects up front; they'd otherwise slip through String() coercion.
    for (const [field, value] of Object.entries({ emailId, password, firstName })) {
        if (typeof value !== 'string') {
            throw new Error(`${field} must be a string`);
        }
    }
    if (lastName !== undefined && typeof lastName !== 'string') {
        throw new Error('lastName must be a string');
    }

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
