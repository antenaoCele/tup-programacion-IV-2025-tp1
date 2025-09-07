import express from 'express';
const app = express();
const port = 6000;

app.use(express.json());


let tareas = [];

app.post("/tareas", (req, res) => {
    let { estado, nombre } = req.body;

    nombre = nombre.trim();
    if (nombre === "") {
        return res.status(400).json({ success: false, mensaje: "El nombre no puede estar vacío" });
    }

    const existe = tareas.some(tarea => tarea.nombre.toLowerCase() === nombre.toLowerCase());
    if (existe) {
        return res.status(400).json({ success: false, mensaje: "La tarea ya existe" });
    }

    if (typeof estado != "boolean") {
        return res.status(400).json({ success: false, mensaje: "El estado debe ser true o false" });
    }

    const nuevaTarea = {
        id: tareas.length + 1,
        nombre,
        estado
    };

    tareas.push(nuevaTarea);
    res.status(201).json({ success: true, data: nuevaTarea });
});

// PUT
app.put("/tareas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = tareas.findIndex(tarea => tarea.id === id);

    if (isNaN(id)) {
        return res.status(400).json({ success: false, mensaje: "id invalido" });
    }

    if (index === -1) {
        return res.status(404).json({ success: false, mensaje: "tarea no encontrada" });
    }

    const { estado, nombre } = req.body;
    if (!nombre || estado === undefined) {
        return res.status(400).json({ success: false, mensaje: "debe enviar los datos a actualizar" });
    }

    if (typeof estado != "boolean") {
        return res.status(400).json({ success: false, mensaje: "el estado debe ser true o false" });
    }

    const existe = tareas.some(tarea => tarea.nombre.toLowerCase() === nombre.toLowerCase() && tarea.id !== id);
    if (existe) {
        return res.status(400).json({ success: false, mensaje: "La tarea ya existe" });
    }


    tareas[index] = { ...tareas[index], nombre, estado };
    res.json({ success: true, data: tareas[index] });
});


//GET FILTRO POR ESTADO
app.get('/tareas', (req, res) => {
    let tareasFiltradas = [...tareas];

    const estado = req.query.estado;

    if (estado !== undefined) {
        if (estado === "true") {
            tareasFiltradas = tareasFiltradas.filter(tarea => tarea.estado === true);
        } else if (estado === "false") {
            tareasFiltradas = tareasFiltradas.filter(tarea => tarea.estado === false);
        }
    }

    res.json({ success: true, data: tareasFiltradas });
})

// Servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
