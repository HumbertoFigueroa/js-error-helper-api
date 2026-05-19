# JS Error Helper API

API REST simple creada con Node.js y Express para ayudar a programadores novatos a entender errores comunes de JavaScript y frontend.

No usa base de datos, autenticacion, TypeScript, IA ni servicios externos.

## Tecnologias

- Node.js
- Express
- JavaScript puro
- nodemon

## Instalacion

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

## Ejecutar en produccion/simple

```bash
npm start
```

Por defecto la API corre en:

```txt
http://localhost:3000
```

## Estructura

```txt
src/
  controllers/
    errorController.js
  routes/
    errorRoutes.js
  data/
    commonErrors.js
  services/
    errorService.js
  app.js
  server.js
```

## Endpoint principal

```txt
POST /api/errors/explain
```

URL completa:

```txt
http://localhost:3000/api/errors/explain
```

## Request example

```json
{
  "message": "Cannot read properties of undefined"
}
```

## Response example: 200 OK

```json
{
  "message": "Error explanation found.",
  "data": {
    "keyword": "Cannot read properties of undefined",
    "meaning": "Estas intentando leer una propiedad de una variable que tiene el valor undefined.",
    "commonCauses": [
      "La variable no fue inicializada.",
      "Un objeto no tiene la propiedad que esperabas.",
      "Estas accediendo a datos antes de que existan."
    ],
    "fixes": [
      "Revisa que la variable tenga un valor antes de usarla.",
      "Usa condicionales para validar si el objeto existe.",
      "Usa optional chaining, por ejemplo user?.name."
    ],
    "example": {
      "wrong": "const name = user.name;",
      "correct": "const name = user?.name || \"Guest\";"
    }
  }
}
```

## Response example: 404 Not Found

```json
{
  "message": "Sorry, I do not have an explanation for that error yet."
}
```

## Response example: 400 Bad Request

```json
{
  "message": "Please send an error message in the request body."
}
```

## Probar con Thunder Client o Postman

1. Ejecuta la API con `npm run dev`.
2. Crea una nueva request.
3. Usa el metodo `POST`.
4. Escribe esta URL: `http://localhost:3000/api/errors/explain`.
5. Ve a `Body`.
6. Selecciona `JSON`.
7. Envia este JSON:

```json
{
  "message": "is not a function"
}
```

8. Presiona `Send`.
9. Deberias recibir una respuesta con status `200 OK` y la explicacion del error.

## Flujo de la API

El flujo es:

```txt
request -> route -> controller -> service -> response
```

1. El cliente envia un request a `POST /api/errors/explain`.
2. La ruta en `src/routes/errorRoutes.js` recibe la URL y llama al controller.
3. El controller en `src/controllers/errorController.js` lee `req.body.message`.
4. El controller llama al service.
5. El service en `src/services/errorService.js` busca una coincidencia en `src/data/commonErrors.js`.
6. El controller responde con `res.json()`.

## Conceptos importantes

### Por que separar archivos

Separar archivos ayuda a que el proyecto sea mas facil de leer:

- `routes`: define las URLs.
- `controllers`: recibe requests y envia responses.
- `services`: contiene la logica de busqueda.
- `data`: guarda los errores comunes en memoria.
- `app.js`: configura Express.
- `server.js`: levanta el servidor.

### Que hace express.json()

`express.json()` permite que Express entienda JSON enviado en el body de una request.

Sin `express.json()`, `req.body` seria `undefined` cuando envies:

```json
{
  "message": "Failed to fetch"
}
```

### Que hace req.body

`req.body` contiene los datos enviados por el cliente.

En este proyecto usamos:

```js
const { message } = req.body;
```

Eso obtiene el campo `message` del JSON enviado.

### Que hace res.json()

`res.json()` envia una respuesta en formato JSON al cliente.

Ejemplo:

```js
res.json({
  message: 'Error explanation found.'
});
```

### Diferencia entre status 200 y 404

`200 OK` significa que la request funciono y la API encontro una explicacion.

`404 Not Found` significa que la API no encontro una explicacion para ese error o que la ruta no existe.
