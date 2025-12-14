const db = require('../config/db');

const getStats = async (req, res) => {
    try {
        const [departments] = await db('departments').count('id as count');
        const [teachers] = await db('teachers').count('id as count');
        const [students] = await db('students').count('id as count');
        const [classes] = await db('classes').count('id as count');
        const [courses] = await db('courses').count('id as count');

        const teacherLoad = await db('teacher_courses')
            .join('teachers', 'teacher_courses.teacher_id', 'teachers.id')
            .join('users', 'teachers.user_id', 'users.id') // Get name
            .select('users.name', 'teachers.department_id')
            .count('teacher_courses.course_id as course_count')
            .groupBy('teachers.id', 'users.name', 'teachers.department_id');

        res.json({
            summary: {
                departments: departments.count,
                teachers: teachers.count,
                students: students.count,
                classes: classes.count,
                courses: courses.count
            },
            teacherLoad
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { getStats };
