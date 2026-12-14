# Escenario A: Cliente estándar con cupo
let esClienteVip = false;
let codigoCupon = "";
let cupoDisponible = 2;

Resultado esperado: la reserva se autoriza y no se aplica descuento, porque el cliente no es VIP y no ingresó cupón.
# salida A:
======== BIENVENIDO A  Color Master - Peluquería ========
La reserva puede realizarse.
---------------------------------
¡RESERVA CONFRMADA CON EXITO!
Cliente Luciana Lopez
Servicio: Coloración
Fecha y hora: 4/11/2026 a las 09:00hs.
Monto final a pagar 50000
---------------------------------

# Escenario B:Cliente VIP con descuento
let esClienteVip = true;
let codigoCupon = "15off";
let cupoDisponible = 5;

Resultado esperado: la reserva se autoriza y se aplica el 15% de descuento ($50.000 − $7.500).

# Salida B:
======== BIENVENIDO A  Color Master - Peluquería ========
La reserva puede realizarse.
¡Se ha aplicado un 15% de descuento a tu reserva!
---------------------------------
¡RESERVA CONFRMADA CON EXITO!
Cliente Luciana Lopez
Servicio: Coloración
Fecha y hora: 4/11/2026 a las 09:00hs.
Monto final a pagar 42500
---------------------------------

# Escenario C: Sin disponibilidad
let cupoDisponible = 0;

Resultado esperado: la reserva se rechaza por falta de cupos. No se calcula precio ni descuento.

# Salida C:
======== BIENVENIDO A  Color Master - Peluquería ========
---------------------------------
LO SENTIMOS: No hay diponibilidad para el: 4/11/2026 a las 09:00hs.
Por favor, intente seleccionar otro horario
---------------------------------

