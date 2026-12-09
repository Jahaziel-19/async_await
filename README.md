# Sistema de Reservas de Restaurante (`async_await`)

Aplicación en Node.js que simula un sistema de reservas en línea utilizando **Promesas** y **`async/await`** con manejo de errores mediante `try/catch`.

## Archivos

- `reservas.js`: Contiene `verificarDisponibilidad`, `enviarConfirmacionReserva`, `hacerReserva` y `crearSistemaReservas`.
- `index.js`: Ejecuta casos de prueba con `hacerReserva` (reservas válidas, exceso de mesas y datos inválidos).
- `reservas.test.js`: Pruebas unitarias deterministas con `node:test`.

## Uso

Ejecutar la simulación principal:

```bash
npm start
```

Ejecutar las pruebas unitarias:

```bash
npm test
```
