const MESAS_INICIALES = 5;
const PROBABILIDAD_EXITO_CORREO = 0.8;
const DELAY_POR_DEFECTO_MS = 600;

/**
 * Crea una instancia del sistema de reservas de restaurante.
 * @param {object} [opciones]
 * @param {number} [opciones.mesasDisponibles=5]
 * @param {number} [opciones.probabilidadExitoCorreo=0.8]
 * @param {number} [opciones.delayMs=600]
 * @param {() => number} [opciones.randomFn=Math.random]
 */
function crearSistemaReservas({
  mesasDisponibles = MESAS_INICIALES,
  probabilidadExitoCorreo = PROBABILIDAD_EXITO_CORREO,
  delayMs = DELAY_POR_DEFECTO_MS,
  randomFn = Math.random,
} = {}) {
  let mesasRestantes = mesasDisponibles;
  const reservasConfirmadas = [];

  /**
   * Verifica de forma asíncrona si hay suficientes mesas disponibles.
   * @param {number} mesasSolicitadas
   * @returns {Promise<string>}
   */
  function verificarDisponibilidad(mesasSolicitadas) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!Number.isInteger(mesasSolicitadas) || mesasSolicitadas <= 0) {
          reject(new Error("El número de mesas solicitadas debe ser un entero positivo."));
          return;
        }

        if (mesasSolicitadas <= mesasRestantes) {
          resolve(
            `Hay disponibilidad para ${mesasSolicitadas} mesa(s) (restantes antes de confirmar: ${mesasRestantes}).`
          );
        } else {
          reject(
            new Error(
              `No hay suficientes mesas disponibles. Solicitadas: ${mesasSolicitadas}, disponibles: ${mesasRestantes}.`
            )
          );
        }
      }, delayMs);
    });
  }

  /**
   * Simula el envío de un correo de confirmación usando Math.random().
   * @param {string} nombreCliente
   * @returns {Promise<string>}
   */
  function enviarConfirmacionReserva(nombreCliente) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const clienteLimpio = typeof nombreCliente === "string" ? nombreCliente.trim() : "";
        if (!clienteLimpio) {
          reject(new Error("El nombre del cliente es obligatorio para enviar la confirmación."));
          return;
        }

        const envioExitoso = randomFn() < probabilidadExitoCorreo;
        if (envioExitoso) {
          resolve(`Correo de confirmación enviado exitosamente a ${clienteLimpio}.`);
        } else {
          reject(new Error(`Fallo al enviar el correo de confirmación a ${clienteLimpio}.`));
        }
      }, delayMs);
    });
  }

  /**
   * Coordina el flujo completo de reserva usando async/await y try/catch.
   * @param {string} nombreCliente
   * @param {number} mesasSolicitadas
   * @returns {Promise<{ exito: boolean, mensaje: string, mesasRestantes: number, error?: string }>}
   */
  async function hacerReserva(nombreCliente, mesasSolicitadas) {
    const cliente = typeof nombreCliente === "string" ? nombreCliente.trim() : "";
    console.log(`\nIniciando reserva para "${cliente || "Sin nombre"}" (${mesasSolicitadas} mesa(s))...`);

    try {
      const msgDisponibilidad = await verificarDisponibilidad(mesasSolicitadas);
      console.log(`  ✓ ${msgDisponibilidad}`);

      const msgCorreo = await enviarConfirmacionReserva(cliente);
      console.log(`  ✓ ${msgCorreo}`);

      mesasRestantes -= mesasSolicitadas;
      const reserva = {
        cliente,
        mesas: mesasSolicitadas,
        fecha: new Date().toISOString(),
      };
      reservasConfirmadas.push(reserva);

      const mensajeFinal = `Reserva confirmada para ${cliente} (${mesasSolicitadas} mesa(s)). Mesas disponibles restantes: ${mesasRestantes}.`;
      console.log(`  ✔ ${mensajeFinal}`);

      return {
        exito: true,
        mensaje: mensajeFinal,
        mesasRestantes,
        reserva,
      };
    } catch (error) {
      const mensajeError = `No se pudo completar la reserva: ${error.message}`;
      console.error(`  ✗ ${mensajeError}`);

      return {
        exito: false,
        mensaje: mensajeError,
        mesasRestantes,
        error: error.message,
      };
    }
  }

  /**
   * Devuelve una copia del estado actual del restaurante.
   */
  function obtenerEstado() {
    return {
      mesasRestantes,
      reservasConfirmadas: [...reservasConfirmadas],
    };
  }

  return {
    verificarDisponibilidad,
    enviarConfirmacionReserva,
    hacerReserva,
    obtenerEstado,
  };
}

const sistemaPorDefecto = crearSistemaReservas();

module.exports = {
  MESAS_INICIALES,
  crearSistemaReservas,
  ...sistemaPorDefecto,
};
