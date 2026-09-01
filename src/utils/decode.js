const decode = (str) => {
    if (!str) return "";
    return Buffer.from(str, 'base64').toString('utf-8');
};

module.exports = decode;