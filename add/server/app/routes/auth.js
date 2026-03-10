const express = require('express');
const authCheck = require('../middleware/authMiddleware');
const authController = require('../controller/authController');
const auth = require('../models/auth');


const router = express.Router();

router.post("/register",  authController.register);
router.post('/login', authController.login);
router.get('/dashboard', authCheck, authController.dashboard);
router.get('/users', authController.getUsers); 


module.exports = router;

