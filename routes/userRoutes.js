const express= require('express')
const UserController = require('../controller/userController')

const router = express.Router()

router.post("/",UserController.createUser)
router.get("/",UserController.getUser)
router.post("/:id",UserController.updateUser)
router.delete("/:id",UserController.deleteUser)

module.exports = router