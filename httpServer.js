import http from "http";
import fs from "fs";

const foods = [
    { id: 1, foodName: "Pizza", category: "Fast Food", price: 250, availability: true },
    { id: 2, foodName: "Burger", category: "Fast Food", price: 120, availability: true },
    { id: 3, foodName: "Cold Coffee", category: "Beverage", price: 100, availability: false }
];

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Welcome to Online Food Ordering</h1>");
    } 
    else if (req.method === "GET" && url.pathname === "/foods") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(foods.filter(food => food.availability)));
    } 
    else if (req.method === "GET" && url.pathname === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>About Us</h1><p>We serve delicious food.</p>");
    } 
    else if (req.method === "GET" && url.pathname === "/menu") {
        fs.readFile("./public/menu.html", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                return res.end("Unable to load menu.");
            }
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });
    } 
    else if (req.method === "POST" && url.pathname === "/add-food") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                const food = JSON.parse(body);
                if (food.id == null || !food.foodName || !food.category ||
                    typeof food.price !== "number" || typeof food.availability !== "boolean") {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ message: "All required fields are necessary." }));
                }
                foods.push(food);
                res.writeHead(201, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Food added successfully", food }));
            } catch {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Invalid JSON" }));
            }
        });
    } 
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 - Route Not Found");
    }
});

server.listen(3000, () => {
    console.log("HTTP Server running at http://localhost:3000");
});
