const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Allow requests from the frontend.
app.use(cors());

// Enable JSON requests.
app.use(express.json());

// Warhammer model data.
const models = [
    {
        code: "CL",
        name: "Chaos Lord",
        points: 95,
        type: "Character",
        lore: "A powerful Chaos champion who leads the forces of the Ruinous Powers."
    },
    {
        code: "LG",
        name: "Legionaries",
        points: 90,
        type: "Battleline",
        lore: "Chaos Space Marines who fight for the dark gods across the galaxy."
    },
    {
        code: "CR",
        name: "Chaos Rhino",
        points: 75,
        type: "Transport",
        lore: "An armoured transport used by Chaos Space Marines to carry warriors into battle."
    }
];

// Test route.
app.get("/", (req, res) => {
    res.json({
        message: "Warhammer Unit Finder API is running!"
    });
});

// Search a model using its abbreviation.
app.get("/api/models/:code", (req, res) => {

    const code = req.params.code.toUpperCase();

    const model = models.find(item => item.code === code);

    if (!model) {
        return res.status(404).json({
            message: "Model not found"
        });
    }

    res.json(model);
});

// Start the server.
app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});