import express from 'express';
import morgan from 'morgan';

const PORT = process.env.PORT || 3000;
const __dirname = process.cwd();
let productos = [
    { id: 1, name: "Product 1", price: 100 },
]

const app = express();
app.use(morgan('dev'));
app.use(express.json());


app.get("/products", (req, res) => {
    res.json(productos)
})

app.post("/products", (req, res) => {
    let newProducto = { ...req.body, id: productos.length + 1 };
    productos.push(newProducto);
    res.status(200).json(newProducto);
})


app.put("/products/:id", (req, res) => {
    const newdata = req.body;
    
    const productfound = productos.find(p => p.id === parseInt(req.params.id));
    
    if (!productfound) {
        return res.status(404).json({ status: 404, message: "Product not found" });
    }

    productos = productos.map(p => ( p.id === parseInt(req.params.id) ? {...p, ...newdata} : p ))

    res.status(200).json({
        status: 200,
        message: "Product updated successfully",
    });
})


app.delete("/products/:id", (req, res) => {
    req.params.id;
    const product = productos.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ status: 404, message: "Product not found" });
    }
    productos = productos.filter(p => p.id !== product.id);
    // ! el estatus 204 no devuelve ningun valor al cliente 
    res.status(204)

})


app.get("/products/:id", (req, res) => {
    req.params.id;
    const product = productos.find(p => p.id === parseInt(req.params.id));

    if (!product) {
        return res.status(404).json({ status: 404, message: "Product not found" });
    }
    res.json(product);
})




app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});