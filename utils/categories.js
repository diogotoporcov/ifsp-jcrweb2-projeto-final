const fs = require('fs');

function extractUniqueCategories(games) {
    const categoriesSet = new Set();

    games.forEach(game => {
        if (game.category) {
            categoriesSet.add(game.category);
        }
    });

    return Array.from(categoriesSet);
}

module.exports = extractUniqueCategories;