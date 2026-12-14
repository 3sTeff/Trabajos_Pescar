const nombreNegocio = "Color Master - Peluquería";
let nombreUsuario = "Luciana Lopez";
let servicioSeleccionado = "Coloración";
let fechaTurno = new Date(2026, 10,4);
let horaTurno = "09:00"
let cupoDisponible = 1;
let esClienteVip = true;
let codigoCupon = "15off";

console.log(`======== BIENVENIDO A  ${nombreNegocio} ========`);

//regla 1: si existen cupos disponibles, podemos aceptar la reserva
if(cupoDisponible > 0){
    let precioBase = 0;
    servicioValido = true;

    //precio base asinado según el servicio
    switch (servicioSeleccionado){
        case "Corte de pelo":
            precioBase = 20000;
            break;
        case "Coloración":
            precioBase = 50000;
            break;
        case "Hidratación":
            precioBase = 15000;
            break;
        default:
            servicioValido = false;
            break;
    }

    if (servicioValido === true){
        console.log("La reserva puede realizarse.");
        //Regla 2: calculo de descuentos y tarifa final
        if(codigoCupon === "15off" || esClienteVip === true){
            descuento = precioBase * 0.15;
            console.log("¡Se ha aplicado un 15% de descuento a tu reserva!");
        }else{
            descuento = 0
        }
        precioFinal = precioBase - descuento;
        turnoConfirmado = true;
        cupoDisponible--;

        //Muestra los resultados procesados con template literals
        console.log(`---------------------------------`);
        console.log(`¡RESERVA CONFRMADA CON EXITO!`);
        console.log(`Cliente ${nombreUsuario}`);
        console.log(`Servicio: ${servicioSeleccionado}`);
        console.log(`Fecha y hora: ${fechaTurno.toLocaleDateString("es-AR")} a las ${horaTurno}hs.`);
        console.log(`Monto final a pagar ${precioFinal}`);
        console.log(`---------------------------------`);
    }else{
        console.log("Ingrese un servicio válido");
    }
}else {
    console.log(`---------------------------------`);
    console.log(`LO SENTIMOS: No hay diponibilidad para el: ${fechaTurno.toLocaleDateString("es-AR")} a las ${horaTurno}hs.`);
    console.log(`Por favor, intente seleccionar otro horario`);
    console.log(`---------------------------------`);
}
