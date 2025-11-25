const { getPosts, addPost, editPost, delPost } = require('./consultas');
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());


// Rutas

app.get('/', (req, res) => {
  res.status(200).send({
    autor: 'Vladimir Faundez',
    academia: 'Desafio Latam',
    proyecto: 'Desafio 4 - Like Me Pt2 - Backend',
  });
});

app.get('/posts', async (req, res) => {
  try {

    const result = await getPosts();
    res.status(200).send({
      message: 'Post obtenidos correctamente',
      data: result,
    });

  } catch (error) {
    res.status(500).send({
      error: 'Error al obtener los posts',
      message: error.message,
    });
  }
});

app.post('/posts', async (req, res) => {
  try {
    const { titulo, descripcion, img, likes = 0 } = req.body;

    // Validamos que vengan los datos
    if (!titulo || !descripcion || !img) {
      return res.status(400).send({
        error: 'Faltan datos',
        message: 'El título, la descripción y la imagen son obligatorios',
      });
    }

    // Agregamos el post
    const result = await addPost(titulo, descripcion, img, likes);
    res.status(201).send({
      message: 'Post agregado correctamente',
      data: result.rows[0],
    });

  } catch (error) {
    res.status(500).send({
      error: 'Error al agregar el post',
      message: error.message,
    });
  }
});

app.put('/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, img, likes } = req.body;

    // Obtener el post actual
    const posts = await getPosts();
    const post = posts.find(p => p.id === parseInt(id));

    // Validar si existe post
    if (!post) {
      return res.status(404).send({
        error: 'Post no encontrado',
        message: `No se encontró un post con el ID ${id}`,
      });
    }

    const edit = await editPost(id, titulo, descripcion, img, likes);

    res.status(200).send({
      message: `Post ${id} editado correctamente`,
      data: edit.rows[0],
    });

  } catch (error) {
    res.status(500).send({
      error: 'Error al agregar el like',
      message: error.message,
    });
  }
});

// Eliminar un post
app.delete('/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Obtener el post actual
    const posts = await getPosts();
    const post = posts.find(p => p.id === parseInt(id));

    // Validar si existe post
    if (!post) {
      return res.status(404).send({
        error: 'Post no encontrado',
        message: `No se encontró un post con el ID ${id}`,
      });
    }

    await delPost(id);

    res.status(200).send({
      message: `Post ${id} eliminado correctamente`,
    });

  } catch (error) {
    res.status(500).send({
      error: 'Error al eliminar el post',
      message: error.message,
    });
  }
});


// PATCH para agregar un like
app.put('/posts/like/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Obtener el post actual
    const posts = await getPosts();
    const post = posts.find(p => p.id === parseInt(id));

    // Validar si existe post
    if (!post) {
      return res.status(404).send({
        error: 'Post no encontrado',
        message: `No se encontró un post con el ID ${id}`,
      });
    }

    const newLikes = post.likes + 1;
    const edit = await editPost(id, post.titulo, post.descripcion, post.img, newLikes);

    res.status(200).send({
      message: `Like agregado al post ${id} correctamente`,
      data: edit.rows[0],
    });

  } catch (error) {
    res.status(500).send({
      error: 'Error al agregar el like',
      message: error.message,
    });
  }
});



// Server
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto: ${PORT}`);
});