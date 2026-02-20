const userService = require("../services/users.service");

async function createUser(req, res, next) {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json({ success: true, data: user });
    } catch (err) {
        next(err);
    }
}

async function getAllUsers(req, res, next) {
    try {
        const users = await userService.getUsers();
        res.json({ success: true, data: users });
    } catch (err) {
        next(err);
    }
}

async function getUser(req, res, next) {
    try {
        const user = await userService.getUser(req.params.id);
        res.json({ success: true, data: user });
    } catch (err) {
        next(err);
    }
}

async function updateUser(req, res, next) {
    try {
        const user = await userService.updateUser(req.params.id, req.body);
        res.json({ success: true, data: user });
    } catch (err) {
        next(err);
    }
}

async function deleteUser(req, res, next) {
    try {
        await userService.deleteUser(req.params.id);
        res.status(204).send();
    } catch (err) {
        next(err);
    }
}

module.exports = { createUser, getAllUsers, getUser, updateUser, deleteUser };