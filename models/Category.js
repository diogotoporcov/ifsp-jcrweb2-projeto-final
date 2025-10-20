'use strict';

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Category = sequelize.define('Category', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
    });

    Category.associate = (models) => {
        Category.hasMany(models.Game, {
            foreignKey: 'categoryId',
            as: 'games',
        });
    };

    return Category;
};
