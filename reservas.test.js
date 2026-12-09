const test = require("node:test");
const assert = require("node:assert/strict");
const { crearSistemaReservas } = require("./reservas");

test("verificarDisponibilidad resuelve cuando hay mesas suficientes y rechaza cuando excede", async () => {
  const sistema = crearSistemaReservas({ mesasDisponibles: 5, delayMs: 5 });

  const mensaje = await sistema.verificarDisponibilidad(3);
  assert.match(mensaje, /disponibilidad para 3 mesa/i);

  await assert.rejects(() => sistema.verificarDisponibilidad(6), /no hay suficientes mesas/i);
  await assert.rejects(() => sistema.verificarDisponibilidad(0), /entero positivo/i);
});

test("enviarConfirmacionReserva usa randomFn para simular éxito y fallo", async () => {
  const sistemaExitoso = crearSistemaReservas({
    probabilidadExitoCorreo: 0.8,
    delayMs: 5,
    randomFn: () => 0.2,
  });
  const ok = await sistemaExitoso.enviarConfirmacionReserva("Ana López");
  assert.match(ok, /enviado exitosamente/i);

  const sistemaConFallo = crearSistemaReservas({
    probabilidadExitoCorreo: 0.8,
    delayMs: 5,
    randomFn: () => 0.95,
  });
  await assert.rejects(
    () => sistemaConFallo.enviarConfirmacionReserva("Ana López"),
    /fallo al enviar/i
  );
});

test("hacerReserva confirma reserva y descuenta mesas cuando todo sale bien", async () => {
  const sistema = crearSistemaReservas({
    mesasDisponibles: 5,
    delayMs: 5,
    randomFn: () => 0.1,
  });

  const res1 = await sistema.hacerReserva("Ana López", 3);
  assert.equal(res1.exito, true);
  assert.equal(res1.mesasRestantes, 2);

  const res2 = await sistema.hacerReserva("Carlos Pérez", 4);
  assert.equal(res2.exito, false);
  assert.match(res2.error, /no hay suficientes mesas/i);
  assert.equal(res2.mesasRestantes, 2);
});

test("hacerReserva no descuenta mesas si falla el envío del correo", async () => {
  const sistema = crearSistemaReservas({
    mesasDisponibles: 5,
    probabilidadExitoCorreo: 0.8,
    delayMs: 5,
    randomFn: () => 0.99,
  });

  const resultado = await sistema.hacerReserva("Lucía Méndez", 2);
  assert.equal(resultado.exito, false);
  assert.match(resultado.error, /fallo al enviar/i);
  assert.equal(sistema.obtenerEstado().mesasRestantes, 5);
  assert.equal(sistema.obtenerEstado().reservasConfirmadas.length, 0);
});
