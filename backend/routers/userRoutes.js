const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

router.get('/', UserController.getAllUsers);
router.get('/me', UserController.getCurrentUser);
router.post('/', UserController.createUser);
router.post('/login', UserController.loginUser);
router.post('/logout', UserController.logoutUser);
router.put('/:id', UserController.updateUser);
router.put('/:id/change-password', UserController.changePassword);
router.delete('/:id', UserController.deleteUser);

module.exports = router;