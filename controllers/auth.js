const jwt = require("jsonwebtoken");
const { sendPasswordResetEmail } = require("../utils/email");

const {generateAuthToken,generateResetToken,verifyResetToken} = require("../utils/generateToken")
const User = require("../models/users");

const SECRET = process.env.SECRET;

exports.getSignIn = (req, res) => {
    res.render("sign-in");
}

exports.postSignIn = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(401).json({
                error: "email already exists"
            })
        }
        const user = await User.create({ name, email, password });
        const token = generateAuthToken(user._id);
        res.cookie('token', token, { httpOnly: true, maxAge: 2 * 60 * 60 * 1000 });
        return res.redirect('/applications');
    }
    catch (err) {
        console.log(err);
    }
};

exports.getLogin = (req, res) => {
    res.render("login", { errorMessage: [], successMessage: [] });
}

exports.postLogin = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password)
    {
        return res.status(401).json({ error: "Email and password are required" });
    }
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password)))
    {
        return res.status(401).json({ error: "Invalid username or password" });
    }
    const token = generateAuthToken(user._id);
    if (token)
    {
        res.cookie('token', token, { httpOnly: true, maxAge: 2 * 60 * 60 * 1000 });
        return res.redirect('/applications');
    }
}

exports.logout = (req, res) => {
    res.clearCookie('token');
    return res.redirect('/');
}

exports.getForgot = (req, res) => {
    res.render("forgot", { message: null, error: null });
}

exports.postForgot = async(req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.render("forgot",{message:null,error:"Email is required"});
    }
    const user = await User.findOne({ email });
    if (!user) {
        return res.render("forgot", { message: null, error: "User is not found" });
    }
    const resetToken = generateResetToken(user._id);
    const resetUrl = `${process.env.CLIENT_URL}/reset?token=${resetToken}`;
    sendPasswordResetEmail(user.email, resetUrl)
    .then(() => {
        res.render("forgot", { message: "Password reset email sent", error: null });
    })
    .catch((err) => {
        console.log(err);
        res.render("forgot", { message: null, error: "Failed to send email" });
    })
}

exports.getReset = (req, res) => {
    const { token } = req.query;
    if (!token) {
        return res.render("reset", { message: null, error: "Not found", token: null });
    }
    try {
        verifyResetToken(token);
        res.render("reset", { message: null, error: null, token: token });
    }
    catch (err) {
        console.log(err);
        return res.render("reset", { message: null, error: "Invalid token", token: null });
    }
}

exports.postReset = async(req, res) => {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
        return res.render("reset", { message: null, error: "Password is required",token:token });
    }

    if (newPassword.length < 8) {
        return res.render("reset", {
            error: "Password must be at least 8 characters.",
            token,
        });
    }

    try {
        const userId = verifyResetToken(token);

        const user = await User.findById(userId);
        
        if (!user) {
            return res.render("reset", { message: null, error: "The user with that email is not found", token: null });
        }

        user.password = newPassword;

        await user.save();

        res.redirect("/");
    }
    catch(err){
        console.log(err);
        return res.render("reset", { message: null, error: "Try again!",token:null });
    }
}