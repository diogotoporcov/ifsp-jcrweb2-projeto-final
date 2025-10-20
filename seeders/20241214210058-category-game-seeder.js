const extractUniqueCategories = require("../utils/categories");

'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Load the JSON file for categories and games
    const gamesData = require('./games.json');
    const categoryList = extractUniqueCategories(gamesData); // Extract unique categories from games data

    // Step 1: Insert Categories
    const formattedCategories = categoryList.map(name => ({
      name,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    await queryInterface.bulkInsert('Categories', formattedCategories, {});

    // Step 2: Fetch category ids based on category names from the Categories table
    const categories = await queryInterface.sequelize.query(
        'SELECT id, name FROM `Categories`',
        { type: Sequelize.QueryTypes.SELECT }
    );

    // Map category names to their corresponding IDs
    const categoryMap = categories.reduce((acc, category) => {
      acc[category.name] = category.id;
      return acc;
    }, {});

    // Step 3: Map the JSON games data to the required format
    const formattedGames = gamesData.map(game => {
      return {
        title: game.name,
        description: game.description,
        categoryId: categoryMap[game.category], // Fetch the categoryId using the category name
        releaseDate: new Date(game.releaseDate),
        coverUrl: game.coverUrl,
        downloadUrl: 'https://example.com/download/' + game.name.replace(/\s+/g, '-').toLowerCase(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    });

    // Step 4: Insert the formatted games data into the database
    await queryInterface.bulkInsert('Games', formattedGames, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Games', null, {});
    await queryInterface.bulkDelete('Categories', null, {});
  },
};
