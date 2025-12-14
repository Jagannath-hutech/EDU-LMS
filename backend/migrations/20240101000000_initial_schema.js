/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema
        // 1. Users
        .createTable('users', (table) => {
            table.increments('id').primary();
            table.string('name').notNullable();
            table.string('email').notNullable().unique();
            table.string('password_hash').notNullable();
            table.enum('role', ['college-admin', 'teacher', 'student']).notNullable();
            table.timestamp('created_at').defaultTo(knex.fn.now());
            table.timestamp('last_activity_timestamp').defaultTo(knex.fn.now());
        })
        // 2. Departments
        .createTable('departments', (table) => {
            table.increments('id').primary();
            table.string('name').notNullable().unique();
        })
        // 3. Teachers
        .createTable('teachers', (table) => {
            table.increments('id').primary();
            table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
            table.integer('department_id').unsigned().references('id').inTable('departments').onDelete('SET NULL');
            table.string('qualification');
        })
        // 4. Courses
        .createTable('courses', (table) => {
            table.increments('id').primary();
            table.string('name').notNullable();
            table.integer('department_id').unsigned().references('id').inTable('departments').onDelete('CASCADE');
            table.boolean('is_active').defaultTo(false); // Derived from assignment, but good to cache
        })
        // 5. Classes
        .createTable('classes', (table) => {
            table.increments('id').primary();
            table.string('name').notNullable().unique(); // e.g., 'CSE-1'
            table.integer('department_id').unsigned().references('id').inTable('departments').onDelete('SET NULL');
            table.integer('class_teacher_id').unsigned().references('id').inTable('teachers').onDelete('SET NULL');
        })
        // 6. Students
        .createTable('students', (table) => {
            table.increments('id').primary();
            table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
            table.integer('department_id').unsigned().references('id').inTable('departments').onDelete('SET NULL');
            table.integer('class_id').unsigned().references('id').inTable('classes').onDelete('SET NULL');
        })
        // 7. Teacher Courses (Assignment)
        .createTable('teacher_courses', (table) => {
            table.increments('id').primary();
            table.integer('teacher_id').unsigned().references('id').inTable('teachers').onDelete('CASCADE');
            table.integer('course_id').unsigned().references('id').inTable('courses').onDelete('CASCADE');
            table.unique(['teacher_id', 'course_id']);
        })
        // 8. Timetable
        .createTable('timetable', (table) => {
            table.increments('id').primary();
            table.integer('class_id').unsigned().references('id').inTable('classes').onDelete('CASCADE');
            table.integer('course_id').unsigned().references('id').inTable('courses').onDelete('CASCADE');
            table.integer('teacher_id').unsigned().references('id').inTable('teachers').onDelete('CASCADE');
            table.string('day_of_week').notNullable(); // Mon, Tue, etc.
            table.time('start_time').notNullable();
            table.time('end_time').notNullable();
        });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema
        .dropTableIfExists('timetable')
        .dropTableIfExists('teacher_courses')
        .dropTableIfExists('students')
        .dropTableIfExists('classes')
        .dropTableIfExists('courses')
        .dropTableIfExists('teachers')
        .dropTableIfExists('departments')
        .dropTableIfExists('users');
};
