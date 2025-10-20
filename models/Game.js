'use strict';

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Game = sequelize.define('Game', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
        },
        categoryId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'Categories', // 'Categories' is the table name
                key: 'id',
            },
            allowNull: false,
        },
        releaseDate: {
            type: DataTypes.DATE,
        },
        coverUrl: {
            type: DataTypes.STRING,
            allowNull: true,
            // Add a comment or validation for storing a URL
            validate: {
                isUrl: true,  // Ensures that the value is a valid URL
            },
        },
        downloadUrl: { // New field to store the download URL
            type: DataTypes.STRING,
            allowNull: true,
            validate: {
                isUrl: true,  // Ensures that the value is a valid URL
            },
        },
    });

    Game.associate = (models) => {
        // Relacionamento muitos-para-muitos com a tabela User via Favorite
        Game.belongsToMany(models.User, {
            through: 'Favorite',
            foreignKey: 'gameId',
            as: 'favoritedByUsers',
        });

        // Relacionamento com a tabela Category
        Game.belongsTo(models.Category, {
            foreignKey: 'categoryId',
            as: 'category',
        });
    };

    return Game;
};
