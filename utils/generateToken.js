const jwt = require("jsonwebtoken");
// const SECRET = "generate_with_crypto_randomBytes_64_hex";
// const RESET_TOKEN_SECRET = "bunny@07";

const SECRET = process.env.SECRET;

const RESET_TOKEN_SECRET = process.env.RESET_TOKEN_SECRET;

const generateAuthToken = (userId) => {
    return jwt.sign({ userId }, SECRET, { expiresIn: "2h" });
}

const generateResetToken = (userId) => {
    return jwt.sign({ userId }, RESET_TOKEN_SECRET, { expiresIn: "2h" });
}

const verifyResetToken = (token) => {
    try {
        const decoded = jwt.verify(token, RESET_TOKEN_SECRET);
        return decoded.userId;
    }
    catch(err)
    {
        return null;
    }
}

module.exports = { generateAuthToken, generateResetToken, verifyResetToken };