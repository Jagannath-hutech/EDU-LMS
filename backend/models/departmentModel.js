const db = require('../config/db');

const Department = {
    create: async (data) => {
        // MySQL returns [id] for auto-increment
        const [id] = await db('departments').insert(data);
        return id;
    },

    findAll: async () => {
        return db('departments').select('*');
    },

    findById: async (id) => {
        return db('departments').where({ id }).first();
    },

    update: async (id, data) => {
        return db('departments').where({ id }).update(data);
    },

    delete: async (id) => {
        return db('departments').where({ id }).del();
    }
};

module.exports = Department;
