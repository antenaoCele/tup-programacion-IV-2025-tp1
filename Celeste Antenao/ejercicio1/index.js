import express from 'express';
const app = express();
const port = 6000;

app.use(express.json());

const figuras = [];
let nombreFigura = "";

//funcion para evitar escribir las propiedades del nuevo objeto en cada get 
function agregarNombre(f) {
    return {
        id: f.id,
        nombre: f.base === f.altura ? "Cuadrado" : "Rectángulo",
        base: f.base,
        altura: f.altura,
        superficie: f.superficie,
        perimetro: f.perimetro
    }

}

//POST 
app.post("/figuras", (req, res) => {
    const { altura, base } = req.body
    if (!altura || !base) {
        return res.status(400).json({ success: false, mensaje: "Debes enviar base y altura" });
    }

    if (altura <= 0 || base <= 0) {
        return res.status(400).json({ success: false, mensaje: "Debes ingresar numeros positivos mayores que cero" });
    }

    if (isNaN(altura) || isNaN(base)) {
        return res.status(400).json({ success: false, mensaje: "Debes ingresar solo numeros" });
    }

    const superficie = base * altura
    const perimetro = 2 * (base + altura)


    const nuevaFigura = {
        id: figuras.length + 1,
        base,
        altura,
        superficie,
        perimetro
    }

    figuras.push(nuevaFigura)
    res.status(201).json({ success: true, data: figuras });
});

// GET: Obtener arreglo completo
app.get('/figuras', (req, res) => {
    const nuevoArreglo = figuras.map(figura => agregarNombre(figura))
    res.json({ success: true, data: nuevoArreglo });
});


// GET: Consultar por id 
app.get('/figuras/:id', (req, res) => {
    const id = Number(req.params.id);
    if (id <= 0 || isNaN(id) || !Number.isInteger(id)) {
        return res.status(404).json({ success: false, mensaje: "ID no encontrado" });
    }

    const figuraEncontrada = figuras.find((f) => f.id === id);

    if (!figuraEncontrada) {
        return res.status(404).json({ sucess: false, message: "Figura no encontrada" })
    }

    res.json({ success: true, data: agregarNombre(figuraEncontrada) });
});


// Servidor escuchando
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
