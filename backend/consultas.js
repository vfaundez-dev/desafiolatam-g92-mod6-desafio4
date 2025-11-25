const conexion = require('./conexion');

// Obtener posts
const getPosts = async () => {
  try {
    const { rows } = await conexion.query("SELECT * FROM posts ORDER BY id DESC");
    return rows;
  } catch (error) {
    return [];
  }
};

// Agregar un post
const addPost = async (titulo, descripcion, img, likes) => {
  try {

    const query = 'INSERT INTO posts (titulo, descripcion, img, likes) VALUES ($1, $2, $3, $4) RETURNING *';
    const values = [titulo, descripcion, img, likes];

    const result = await conexion.query(query, values);
    return result;
    
  } catch (error) {
    return null;
  }
}

// Editar un post
const editPost = async (id, titulo, descripcion, img, likes) => {
  try {

    const query = 'UPDATE posts SET titulo = $1, descripcion = $2, img = $3, likes = $4 WHERE id = $5 RETURNING *';
    const values = [titulo, descripcion, img, likes, id];

    const result = await conexion.query(query, values);
    return result;
    
  } catch (error) {
    return null;
  }
};

// Eliminar un post
const delPost = async (id) => {
  try {

    const query = 'DELETE FROM posts WHERE id = $1';
    const values = [id];

    const result = await conexion.query(query, values);
    return result;
    
  } catch (error) {
    return null;
  }
};


module.exports = {
  getPosts,
  addPost,
  editPost,
  delPost,
};