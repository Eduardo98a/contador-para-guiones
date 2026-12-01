const caja = document.getElementById("guion");
const boton = document.getElementById("btn");
const salida = document.getElementById("resultado");

function cont_p(caja){
        const tt = caja.value.split(/\s+/) //cortar el texto



        const palabras = tt.filter((palabra) => palabra !== "") //filtrar el texto, no espacios

        return palabras.length
}

function cont_segundos(caja){
    const estimado = cont_p(caja) / 2.5
    return Math.round(estimado)
}

boton.addEventListener("click", () => {

  salida.textContent = "Palabras: " + cont_p(caja) + ".  -------  Estimado: " + cont_segundos(caja) + " segundos";
});