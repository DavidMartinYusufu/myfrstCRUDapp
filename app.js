const express = require("express")
const app = express()

app.use(express.json())

const PORT = 3021

app.listen(PORT, () => {
    console.log(`sever running on port ${PORT}`)
})

app.get("/", (req, res) => {
    res.send("hello world")
})


const device = []

app.post("/api/phones", (req, res) => {

    const tech = req.body

    device.push(tech)
    res.json(device)
})

app.get("/api/phones", (req, res) => {
  res.json(device);
})

app.delete("/api/phones", (req, res) => {
    const deleteData = device.splice(1,1)
    res.json(deleteData);
});

app.put("/api/phones/:id", (req, res) => {
    const id = Number(req.params.id)
    const updateData = req.body

    device[id] = updateData

    res.json(device)
})





























const products = [];

//create a product
app.post("/api/products", (req, res) => {
  const { name, price, description, size, color, quantity } = req.body;

  if (!name || !price) {
    return res.status(404).json({ error: "name and price are required" });
  } else {
    const newProduct = { name, price, description, size, color, quantity };
    products.push(newProduct);
    res.status(201).json(newProduct);
  }
});
