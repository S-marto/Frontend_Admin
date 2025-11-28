var express = require('express');
var router = express.Router();
const axios = require('axios');

/* GET home page */
router.get('/', function (req, res) {
  res.render('index', { title: 'Express' });
});

/* LISTAR FOTOS */
router.get('/photos', async function (req, res) {
  try {
    const response = await axios.get('http://localhost:4444/fotos/findAll/json');
    const photos = response.data;
    res.render('photos_list', { photos });

  } catch (error) {
    console.log(error);
    res.render('photos_list', { photos: [] });
  }
});

/* FORMULARIO PARA AÑADIR */
router.get('/photos/add', function (req, res) {
  res.render('fotos_formulario');
});

/* FORMULARIO PARA EDITAR */
router.get('/photos/edit/:id', async function (req, res) {
  const id = req.params.id;

  try {
    // Llamada correcta a tu backend
    const URL = `http://localhost:4444/fotos/findAllById/${id}/json`;
    const response = await axios.get(URL);

    if (response.data.length === 0) {
      return res.render('error', { message: "Foto no encontrada" });
    }

    const photo = response.data[0];

    res.render('photos_edit', { photo });

  } catch (error) {
    console.log(error);
    res.render('error', { message: "Error cargando la foto" });
  }
});

/* GUARDAR FOTO */
router.post('/photos/save', async function (req, res) {

  const { titulo, descripcion, calificacion } = req.body;

  const data = {
    titulo,
    descripcion,
    calificacion,
    ruta: ""   // Luego con multer se llenará
  };

  try {
    const response = await axios.post('http://localhost:4444/fotos/save', data);

    return res.redirect('/photos');

  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

/* ACTUALIZAR FOTO */
router.post('/photos/update', async function (req, res) {

  const { id, titulo, descripcion, calificacion, ruta } = req.body;

  const data = {
    id,
    titulo,
    descripcion,
    calificacion,
    ruta
  };

  try {
    // Aquí debe ser PUT
    await axios.put('http://localhost:4444/fotos/update', data);

    res.redirect('/photos');

  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


router.get('/photos/delete/:id', async function (req, res) {
  let { id } = req.params;

  const URL = `http://localhost:4444/fotos/delete/${id}`;

  await axios.delete(URL);

  res.redirect('/photos');
});

module.exports = router;
