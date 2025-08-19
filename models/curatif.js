
const Sequelize = require('sequelize')
const sequelize = require('./../database/sequelize')

module.exports = sequelize.define('curativeTasks', {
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
	comment: {
        field: 'comment',
        type: Sequelize.STRING,
    },
    compDate: {
        field: 'compDate',
        type: Sequelize.DATE,
    },
    startTime: {
        field: 'startTime',
        type: Sequelize.STRING,
    },
    endTime: {
        field: 'endTime',
        type: Sequelize.STRING,
    },
    machine: {
        field: 'machine',
        type: Sequelize.STRING,
    },
    intervenant: {
        field: 'intervenant',
        type: Sequelize.STRING,
    },
    intervenant: {
        field: 'intervenant',
        type: Sequelize.STRING,
    },
    influence: {
        field: 'influence',
        type: Sequelize.INTEGER,
    },
    zone: {
        field: 'zone',
        type: Sequelize.STRING,
    },
    createdAt: Sequelize.DATE,
    updatedAt: Sequelize.DATE
});