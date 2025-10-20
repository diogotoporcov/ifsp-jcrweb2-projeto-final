const { Router } = require("express");
const { Category } = require("../../models");

const router = Router();

router.get("/", async (req, res) => {
    try {
        const categories = await Category.findAll();
        return res.json(categories);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch categories' });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);

        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }

        return res.json(category);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch category' });
    }
});

router.post("/", async (req, res) => {
    try {
        const { name } = req.body;

        const existingCategory = await Category.findOne({ where: { name } });
        if (existingCategory) {
            return res.status(400).json({ error: 'Category already exists' });
        }

        const newCategory = await Category.create({ name });

        return res.status(201).json(newCategory);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to create category' });
    }
});

router.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        const category = await Category.findByPk(id);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }

        await category.update({ name });

        return res.json(category);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to update category' });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findByPk(id);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }

        const associatedGames = await category.getGames();
        if (associatedGames.length > 0) {
            return res.status(400).json({ error: 'Cannot delete category with associated games' });
        }

        await category.destroy();

        return res.status(204).send();
    } catch (error) {
        return res.status(500).json({ error: 'Failed to delete category' });
    }
});

module.exports = router;
