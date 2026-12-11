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

app.post("/api/products", (req, res) => {
    const {name,brand,category,price,currency,inStock,releaseYear,colors,specifications,} = req.body
    const product = {id: crypto.randomUUID(),name,brand,category,price,currency,inStock,releaseYear,colors,specifications,}

    device.push(product)
    res.json(device)
})

app.get("/api/products", (req, res) => {
  res.json(device);
})

app.delete("/api/products", (req, res) => {
    const deleteData = device.splice(1,1)
    res.json(device);
    res.json("item deleted successfully");
});

app.put("/api/products/:index", (req, res) => {
    const index = Number(req.params.index)
    const updateData = req.body

    device[index] = updateData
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
