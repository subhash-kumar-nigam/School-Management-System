const Account = require("../models/account.model");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
const sendEmail = require("../utils/sendEmail");

// ====================================================
// EMAIL SETUP — (Use Gmail App Password, not real password)
// ====================================================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "yourgmail@gmail.com", // replace with your Gmail
    pass: "your-app-password",   // replace with your Gmail App Password
  },
});

// ====================================================
// SIGNUP — POST /api/v1/account/signup
// ====================================================
exports.signup = async (req, res) => {
  try {
    const { firstname, lastname, email, password, confirmPassword } = req.body;

    // ✅ Validation
    if (!firstname || !lastname || !email || !password || !confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required." });
    }

    if (password !== confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: "Passwords do not match." });
    }

    // ✅ Check existing account
    const existingAccount = await Account.findOne({ where: { email } });
    if (existingAccount) {
      return res
        .status(400)
        .json({ success: false, message: "Email already registered." });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Create new account
    const newAccount = await Account.create({
      firstname,
      lastname,
      email,
      password: hashedPassword,
    });

    // ✅ Send Welcome Email
    await sendEmail(
      email,
      "Welcome to Our Platform!",
      `Hello ${firstname},\n\nYour account has been successfully created.\n\nThank you for joining us!`
    );

    return res.status(201).json({
      success: true,
      message: "Account created successfully. Check your email for confirmation.",
      data: {
        id: newAccount.id,
        firstname: newAccount.firstname,
        lastname: newAccount.lastname,
        email: newAccount.email,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating account.",
      error: error.message,
    });
  }
};


// ====================================================
// SIGNIN — POST /api/v1/account/signin
// ====================================================
// ====================================================
// SIGNIN — POST /api/v1/account/signin
// ====================================================
exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    // ✅ Find account by email
    const account = await Account.findOne({ where: { email } });
    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Account not found. Please sign up first.",
      });
    }

    // ✅ Compare password
    const isMatch = await bcrypt.compare(password, account.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // ✅ Prepare user data (no password)
    const userData = {
      id: account.id,
      firstname: account.firstname,
      lastname: account.lastname,
      email: account.email,
    };

    // ✅ (Optional) Remove email sending if it causes error
    // await transporter.sendMail({
    //   from: '"Your App" <yourgmail@gmail.com>',
    //   to: email,
    //   subject: "Login Successful",
    //   text: `Hello ${account.firstname}, you have successfully signed in.`,
    // });

    // ✅ Send response with correct data structure
    return res.json({
      success: true,
      message: "Signin successful.",
      data: userData, // 👈 this will contain firstname and email
    });

  } catch (error) {
    console.error("Signin error:", error);
    return res.status(500).json({
      success: false,
      message: "Error during signin.",
      error: error.message,
    });
  }
};

