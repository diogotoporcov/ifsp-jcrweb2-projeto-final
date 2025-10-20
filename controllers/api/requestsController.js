'use strict';

const { Router } = require('express');
const { Request } = require('../../models');

const router = Router();


router.get("/", async (req, res) => {
    try {
        const requests = await Request.findAll();
        return res.json(requests);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch requests' });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const requestId = req.params.id;
        const request = await Request.findByPk(requestId);

        if (!request) {
            return res.status(404).json({ error: 'Request not found' });
        }

        return res.json(request);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch request' });
    }
});

router.post("/", async (req, res) => {
    try {
        const { gameTitle, gameWebsite } = req.body;

        const newRequest = await Request.create({ gameTitle, gameWebsite });

        return res.status(201).json(newRequest);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to create request' });
    }
});

router.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['PENDING', 'ACCEPTED', 'REJECTED'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status value' });
        }

        const request = await Request.findByPk(id);
        if (!request) {
            return res.status(404).json({ error: 'Request not found' });
        }

        await request.update({ status });

        return res.json(request);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to update request' });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const request = await Request.findByPk(id);
        if (!request) {
            return res.status(404).json({ error: 'Request not found' });
        }

        await request.destroy();

        return res.status(204).send();
    } catch (error) {
        return res.status(500).json({ error: 'Failed to delete request' });
    }
});

module.exports = router;
