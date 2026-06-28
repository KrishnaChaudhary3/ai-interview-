const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/auth.routes')
const interviewRoutes = require('./routes/interview.routes')

const app = express()

app.use(cors({ origin: 'http://localhost:5174' }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/interview', interviewRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'AI Interview API is running!' })
})

const PORT = process.env.PORT || 5000

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () => console.log('Server running on port ' + PORT))
  })
  .catch(err => {
    console.log('DB error:', err.message)
  })