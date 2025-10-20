'use strict';

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    return sequelize.define('Request', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        gameTitle: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        gameWebsite: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('PENDING', 'ACCEPTED', 'REJECTED'),
            defaultValue: 'PENDING',
        },
    });
};
