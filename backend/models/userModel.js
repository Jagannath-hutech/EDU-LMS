const db = require('../config/db');

const User = {
    create: async (data) => {
        // PostgreSQL requires .returning('id') and returns [{id: ...}]
        const [{id}] = await db('users').insert(data).returning('id');
        return id;
    },

    findByEmail: async (email) => {
        return db('users').where({ email }).first();
    },

    findById: async (id) => {
        return db('users').where({ id }).first();
    },

    updateLastActivity: async (id) => {
        return db('users')
            .where({ id })
            .update({ last_activity_timestamp: db.fn.now() });
    },

    // Helper to ensure inactivity logout works by checking DB timestamp if needed
    // However, for efficiency, middleware usually relies on the one fetched.
};

module.exports = User;
