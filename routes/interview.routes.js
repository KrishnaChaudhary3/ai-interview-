const express = require('express')
const router = express.Router()
const { chat } = require('../controllers/interview.controller')
const authMiddleware = require('../middleware/auth.middleware')

router.post('/chat', authMiddleware, chat)

module.exports = router