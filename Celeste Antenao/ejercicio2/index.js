import express from 'express';
const app = express();
const port = 5000;

app.use(express.json());

let alumnos = [];

// POST
app.post("/alumnos", (req, res) => {
    let { nota1, nota2, nota3, nombre } = req.body;

    if (!nombre || nota1 === undefined || nota2 === undefined || nota3 === undefined) {
        return res.status(400).json({ success: false, mensaje: "Debes enviar las 3 notas y el nombre" });
    }


    nota1 = Number(nota1);
    nota2 = Number(nota2);
    nota3 = Number(nota3);
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        return res.status(400).json({ success: false, mensaje: "Las notas deben ser números" });
    }


    if (nota1 < 1 || nota1 > 10 || nota2 < 1 || nota2 > 10 || nota3 < 1 || nota3 > 10) {
        return res.status(400).json({ success: false, mensaje: "Las notas deben estar entre 1 y 10" });
    }


    nombre = nombre.trim();
    if (nombre === "") {
        return res.status(400).json({ success: false, mensaje: "El nombre no puede estar vacío" });
    }


    const existe = alumnos.some(alumno => alumno.nombre.toLowerCase() === nombre.toLowerCase());
    if (existe) {
        return res.status(400).json({ success: false, mensaje: "El alumno ya existe" });
    }


    const nuevoAlumno = {
        id: alumnos.length + 1,
        nombre,
        nota1,
        nota2,
        nota3
    };

    alumnos.push(nuevoAlumno);
    res.status(201).json({ success: true, data: nuevoAlumno });
});

// PUT
app.put("/alumnos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = alumnos.findIndex(alumno => alumno.id === id);

    //ENCONTRANDO ALUMNO
    if (index === -1) {
        return res.status(404).json({ success: false, mensaje: "Alumno no encontrado" });
    }

    //Validando lo que ingresa por el body
    let { nombre, nota1, nota2, nota3 } = req.body;

    if (!nombre || nota1 === undefined || nota2 === undefined || nota3 === undefined) {
        return res.status(400).json({ success: false, mensaje: "Debes enviar los datos a actualizar" });
    }

    nota1 = Number(nota1);
    nota2 = Number(nota2);
    nota3 = Number(nota3);
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        return res.status(400).json({ success: false, mensaje: "Las notas deben ser números" });
    }


    if (nota1 < 1 || nota1 > 10 || nota2 < 1 || nota2 > 10 || nota3 < 1 || nota3 > 10) {
        return res.status(400).json({ success: false, mensaje: "Las notas deben estar entre 1 y 10" });
    }

    nombre = nombre.trim();
    if (nombre === "") {
        return res.status(400).json({ success: false, mensaje: "El nombre no puede estar vacío" });
    }

    const existe = alumnos.some((alumno, i) =>
        alumno.nombre.toLowerCase() === nombre.toLowerCase() && i !== index
    );

    if (existe) {
        return res.status(400).json({ success: false, mensaje: "El alumno ya existe" });
    }


    alumnos[index] = { ...alumnos[index], nombre, nota1, nota2, nota3 };
    res.json({ success: true, data: alumnos[index] });
});

// GET 
app.get('/alumnos', (req, res) => {
    const nuevoArreglo = alumnos.map(alumno => {
        const promedio = (alumno.nota1 + alumno.nota2 + alumno.nota3) / 3;
        return {
            id: alumno.id,
            nombre: alumno.nombre,
            nota1: alumno.nota1,
            nota2: alumno.nota2,
            nota3: alumno.nota3,
            promedio,
            condicion: promedio < 6
                ? "Reprobado"
                : (promedio < 8 ? "Aprobado" : "Promocionado")
        };
    });
    res.json({ success: true, data: nuevoArreglo });
});

// Servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
