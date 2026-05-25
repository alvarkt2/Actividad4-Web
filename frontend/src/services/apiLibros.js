import axios from "axios";



const API_URL = "http://localhost:8080/libros";



export const getLibros = async () => {

  const response = await axios.get(API_URL);

  return response.data;

};



export const createLibro = async (libro) => {

  const response = await axios.post(
    API_URL,
    libro
  );

  return response.data;

};



export const deleteLibro = async (id) => {

  const response = await axios.delete(
    `${API_URL}/${id}`
  );

  return response.data;

};

/* =========================
   ACTUALIZAR LIBRO
========================= */

export const updateLibro = async (
  id,
  libro
) => {

  const response = await axios.put(
    `${API_URL}/${id}`,
    libro
  );

  return response.data;

};