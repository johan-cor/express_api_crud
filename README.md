# EXPRESS-API-CRUD

Este proyecto es una API RESTful desarrollada con Node.js y Express que implementa operaciones CRUD (Crear, Leer, Actualizar y Eliminar) para la gestión de productos. Es ideal para aprender los conceptos básicos de la creación de APIs con Express y el manejo de rutas, middlewares y peticiones HTTP.

## Características principales

- **Listar productos:** Permite obtener la lista completa de productos disponibles.
- **Obtener producto por ID:** Permite consultar la información de un producto específico mediante su identificador único.
- **Crear producto:** Permite agregar un nuevo producto enviando los datos necesarios en el cuerpo de la petición.
- **Actualizar producto:** Permite modificar los datos de un producto existente mediante su ID.
- **Eliminar producto:** Permite eliminar un producto específico de la lista.

## Endpoints disponibles

- `GET /products` — Devuelve todos los productos.
- `GET /products/:id` — Devuelve un producto por su ID.
- `POST /products` — Crea un nuevo producto (requiere JSON en el body).
- `PUT /products/:id` — Actualiza un producto existente por su ID (requiere JSON en el body).
- `DELETE /products/:id` — Elimina un producto por su ID.

## Tecnologías utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Morgan](https://www.npmjs.com/package/morgan) (middleware para logging de peticiones)

## Ejecución del proyecto

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Inicia el servidor:

   ```bash
   npm start
   ```

3. El servidor estará disponible en `http://localhost:3000` (o el puerto definido en la variable de entorno `PORT`).

## Notas adicionales

- Los productos se almacenan en memoria (no hay base de datos), por lo que los datos se reinician cada vez que se reinicia el servidor.
- El proyecto es ideal para fines educativos y de práctica con Express.

---
Desarrollado como parte de un curso de Node.js y Express.
