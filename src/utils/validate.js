const validator = require('validator');

const validate = (data)=>{

    const {emailId,password} = data;

    const validEmail = validator.isEmail(emailId);
    if(!validEmail){
        throw new Error('Invalid email');
    }

    const strongPassword = validator.isStrongPassword(password);
    if(!strongPassword){
        throw new Error('Weak password');
    }
}

module.exports = validate;