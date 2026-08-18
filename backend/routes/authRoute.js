const express = require("express");
const { signUp, logIn, logOut, currentUser} = require("../controllers/authController");

const authRouter = express.Router();

authRouter.post("/signup", signUp);
authRouter.post("/login", logIn);
authRouter.post("/logout", logOut);

authRouter.get("/current-user", currentUser);

module.exports = authRouter;