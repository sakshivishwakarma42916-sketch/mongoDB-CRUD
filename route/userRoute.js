const express = require('express')
const { getUser, createUser } = require('../Controller/userController')

const router = express.Router()



router.get('/get-all',getUser)

router.post('/create',createUser)





module.exports = router