
const Sequelize = require('sequelize')
const sequelize = require('./../database/sequelize')

module.exports = sequelize.define('employes', {
    employeId: {
        field: 'employeId',
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        field: 'name',
        type: Sequelize.STRING,
        validate : {
            notEmpty: {
                args: true,
                msg: 'name is required'
            },
            len: {
                args: [2,100],
                msg: 'name must be between 2 and 50 characters'
            }
        }
    },
    job: {
        field: 'job',
        type: Sequelize.STRING,
    },
    preventif: {
        field: 'preventif',
        type: Sequelize.INTEGER,
    },
    zone: {
        field: 'zone',
        type: Sequelize.STRING,
    },
    createdAt: Sequelize.DATE,
    updatedAt: Sequelize.DATE
});