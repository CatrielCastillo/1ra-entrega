
confirm ("Desea reservar turnos para su moto acuatica?");

const horarios = ["8hs", "10hs", "12hs", "14hs", "16hs", "18hs"];
console.log(horarios);

function reservarHorarios () {
    let horarioReservado = prompt ("Los turnos son de 2 horas cada uno." +
        "\nLos horarios a elegir son: " + horarios.join(", ") + "." + 
        "\nRecuerda elegir solo un horario.").toLowerCase();
    console.log ("El horario de la reserva es " + horarioReservado);
    let horarioElegido = horarios.indexOf (horarioReservado);
    
    
    while (horarioElegido == -1 ) { 
           alert ("Horario no disponible");

            horarioReservado = prompt ("Los turnos son de 2 horas cada uno." +
            "\nLos horarios a elegir son: " + horarios.join(", ") + "." + 
            "\nRecuerda elegir solo un horario.");
            horarioElegido = horarios.indexOf (horarioReservado);
        }
    
            horarios.splice (horarioElegido, 1); 
            console.log (horarios);
        confirm ("El horario elegido es " + horarioReservado);
    
        
}
 reservarHorarios ();

const motos = ["premium", "ultrapremium", "deluxe", "deportiva"];

function reservarMotos () {
    let motoReservada = prompt ("Recuerde que solo se puede elegir 1 modelo de moto acuatica por dia" 
        + "\nLos modelos a elegir son: " + motos.join(", ") + "."
    ).toLowerCase();
    console.log ("La moto reservada es " + motoReservada);
    let motoElegida =motos.indexOf (motoReservada);
    while (motoElegida == -1) {
        alert ("Moto no disponible");
        motoReservada = prompt ("Recuerde que solo se puede elegir 1 modelo de moto acuatica por dia" 
            + "\nLos modelos a elegir son: " + motos.join(", ") + ".");
        motoElegida =motos.indexOf (motoReservada);
    }
   
        confirm("La moto elegida es " + motoReservada)
    
    }
 reservarMotos ()

let otroTurno = confirm ("¿Desea reservar otro horario?");

while (otroTurno) {
    reservarHorarios()
    reservarMotos()
    otroTurno = confirm("¿Desea reservar otro horario?");
}

alert ("Gracias por confiar en nosotros. \n Los esperamos.")