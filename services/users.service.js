const { v4: uuidv4 } = require("uuid");

// Temporary in-memory storage
const users = [];

async function createUser(body) {
    const { name, email, age } = body;
    const id = uuidv4();

    const newUser = { id, name, email, age };
    users.push(newUser);
    return newUser;
}

async function getUsers() {
    return users;
}

async function getUser(id) {
    const user = users.find(u => u.id === id);
    if (!user) {
        const error = new Error("User not found");
        error.status = 404;
        throw error;
    }
    return user;
}

async function updateUser(id, body) {
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
        const error = new Error("User not found");
        error.status = 404;
        throw error;
    }

    const user = users[userIndex];
    users[userIndex] = {
        ...user,
        ...body
    };
    return users[userIndex];
}

async function deleteUser(id) {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        const error = new Error("User not found");
        error.status = 404;
        throw error;
    }
    users.splice(index, 1);
}

module.exports = { createUser, getUsers, getUser, updateUser, deleteUser };