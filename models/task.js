const Sequelize = require('sequelize')
const sequelize = require('./../database/sequelize')

module.exports = sequelize.define('tasks', {
    taskId: {
        field: 'taskId',
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        field: 'title',
        type: Sequelize.STRING,
        validate : {
            notEmpty: {
                args: true,
                msg: 'title name is required'
            },

        }
    },
    description: {
        field: 'description',
        type: Sequelize.STRING,
    },
    dueDate: {
        field: 'dueDate',
        type: Sequelize.STRING
    },
	periode: {
        field: 'periode',
        type: Sequelize.INTEGER,
    },
    zone: {
        field: 'zone',
        type: Sequelize.STRING,
    },
    machineId: {
        field: 'machineId',
        type: Sequelize.INTEGER,
		allowNull: false
    },
    createdAt: Sequelize.DATE,
    updatedAt: Sequelize.DATE,
	deletedAt: Sequelize.DATE
},{
	timestamp: true,
	paranoid: true
});