'use strict';

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Favorite = sequelize.define('Favorite', {
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        gameId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    });

    return Favorite;
};
