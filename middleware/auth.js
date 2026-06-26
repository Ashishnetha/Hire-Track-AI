const jwt = require("jsonwebtoken");
const User = require("../models/users");

exports.protect = async (req, res, next) => {
    try {
        let token;
        const authHeader = req.headers.authorization;
        
        console.log("Protect middleware called for:", req.path);
        console.log("Cookies:", req.cookies);
        console.log("Auth Header:", authHeader);
        
        // Check for Bearer token in Authorization header
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
            console.log("Token from Authorization header");
        } 
        // Check for token in cookies
        else if (req.cookies && req.cookies.token) {
            token = req.cookies.token;
            console.log("Token from cookies:", token);
        }

        if (!token) {
            console.log("No token found - redirecting to /");
            return res.redirect('/');
        }

        const decoded = jwt.verify(token, process.env.SECRET);
        console.log("Token verified, userId:", decoded.userId);
        
        const user = await User.findById(decoded.userId);
        if (!user) {
            console.log("User not found in database");
            return res.redirect('/');
        }

        req.user = { id: user._id, name: user.name, email: user.email };
        console.log("User authenticated:", req.user.email);
        next();
    } catch (err) {
        console.log("Auth error:", err.message);
        return res.redirect('/');
    }
};




























































//const jwt = require("jsonwebtoken");

// const User = require("../models/users");

// const SECRET = "Ashish@2005";

// const protect = async (req, res, next) => {
//     const authHeader = req.headers.authorization;
//     if (!authHeader || !authHeader.startsWith('Bearer'))
//     {
//         res.status(401).json({ error: "User not found" });
//     }
//     const token = authHeader.split(' ')[1];
//     try {
//         const decoded = jwt.verify(token, SECRET);
//         const user = await User.findById(decoded.userId);
//         if (!user) {
//             return res.status(401).json({ error: "User not found" });
//         }
//         req.user = { id: user._id, name: user, email: user.email };
//         next();
//     } catch (error) {
//         console.log(error);
//     }
// }