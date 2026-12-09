const { hacerReserva } = require("./reservas");

/**
 * Ejecuta distintos escenarios de reserva para probar disponibilidad,
 * envío de confirmación y manejo de errores.
 */
async function ejecutarPruebasDeReserva() {
  console.log("=== Sistema de Reservas del Restaurante (Async / Await) ===");

  // Caso 1: Número de mesas menor o igual a las disponibles (5 iniciales)
  await hacerReserva("Ana López", 3);

  // Caso 2: Número de mesas mayor a las disponibles restantes (quedan 2 si Caso 1 tuvo éxito)
  await hacerReserva("Carlos Pérez", 6);

  // Caso 3: Otra reserva válida dentro de las mesas restantes
  await hacerReserva("Lucía Méndez", 2);

  // Caso 4: Solicitud inválida (0 mesas)
  await hacerReserva("Mario Ruiz", 0);

  console.log("\n=== Fin de la simulación de reservas ===");
}

if (require.main === module) {
  ejecutarPruebasDeReserva();
}

module.exports = {
  ejecutarPruebasDeReserva,
};
