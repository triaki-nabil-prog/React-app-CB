const Sequelize = require('sequelize')
const sequelize = require('./../database/sequelize')

module.exports = sequelize.define('users', {
    userId: {
        field: 'id',
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    zone: {
        field: 'zone',
        type: Sequelize.STRING,
    },
    password: {
        field: 'password',
        type: Sequelize.STRING,
    },
    isAdmin: {
        field: 'isAdmin',
        type: Sequelize.BOOLEAN,
    }
},{
	timestamps: false,
});