import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

let foods = [
    { id: 1, foodName: "Pizza", category: "Fast Food", price: 250, availability: true },
    { id: 2, foodName: "Burger", category: "Fast Food", price: 120, availability: true },
    { id: 3, foodName: "Pasta", category: "Italian", price: 180, availability: true }
];

function validFood(food) {
    return food.foodName && food.category &&
        typeof food.price === "number" && food.price > 0 &&
        typeof food.availability === "boolean";
}

app.get("/foods", (req, res) => {
    res.json(foods);
});

app.get("/foods/:id", (req, res) => {
    const food = foods.find(item => item.id === Number(req.params.id));
    if (!food) return res.status(404).json({ message: "Food not found" });
    res.json(food);
});

app.post("/foods", (req, res) => {
    const { id, foodName, category, price, availability } = req.body;
    if (id == null || !validFood({ foodName, category, price, availability })) {
        return res.status(400).json({ message: "Invalid or missing food details" });
    }
    if (foods.some(item => item.id === Number(id))) {
        return res.status(400).json({ message: "Food ID already exists" });
    }
    const food = { id: Number(id), foodName, category, price, availability };
    foods.push(food);
    res.status(201).json({ message: "Food added successfully", food });
});

app.put("/foods/:id", (req, res) => {
    const index = foods.findIndex(item => item.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ message: "Food not found" });
    const { foodName, category, price, availability } = req.body;
    if (!validFood({ foodName, category, price, availability })) {
        return res.status(400).json({ message: "Invalid or missing food details" });
    }
    foods[index] = { id: Number(req.params.id), foodName, category, price, availability };
    res.json({ message: "Food updated successfully", food: foods[index] });
});

app.delete("/foods/:id", (req, res) => {
    const index = foods.findIndex(item => item.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ message: "Food not found" });
    const deletedFood = foods.splice(index, 1);
    res.json({ message: "Food deleted successfully", food: deletedFood[0] });
});

app.use((err, req, res, next) => {
    res.status(400).json({ message: "Invalid request body" });
});

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
