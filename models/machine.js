const Sequelize = require('sequelize')
const sequelize = require('./../database/sequelize')

module.exports = sequelize.define('machines', {
    machineId: {
        field: 'machineId',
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
                msg: 'name must be between 2 and 20 characters'
            }

        }
    },
    description: {
        field: 'description',
        type: Sequelize.STRING,
    },
    codification: {
        field: 'codification',
        type: Sequelize.STRING,
    },
    zone: {
        field: 'zone',
        type: Sequelize.STRING,
    },
    createdAt: Sequelize.DATE,
    updatedAt: Sequelize.DATE

});