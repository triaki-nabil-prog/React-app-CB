const Sequelize = require('sequelize')
const sequelize = require('./../database/sequelize')

module.exports = sequelize.define('CompTasks', {
    compTaskId: {
        field: 'compTaskId',
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    compDate: {
        field: 'compDate',
        type: Sequelize.STRING,
    },
	dueDate: {
        field: 'dueDate',
        type: Sequelize.STRING,
    },
	title: {
        field: 'title',
        type: Sequelize.STRING,
    },
	comment: {
        field: 'comment',
        type: Sequelize.STRING,
    },
	periode: {
        field: 'periode',
        type: Sequelize.INTEGER,
    },
	machineId: {
        field: 'machineId',
        type: Sequelize.INTEGER,
    },
	machineName: {
        field: 'machineName',
        type: Sequelize.STRING,
    },
    zone: {
        field: 'zone',
        type: Sequelize.STRING,
    },
    taskId: {
        field: 'taskId',
        type: Sequelize.INTEGER,
		allowNull: false
    },
	color: {
        field: 'color',
        type: Sequelize.INTEGER,
    },
	createdAt: Sequelize.DATE,
    updatedAt: Sequelize.DATE
});