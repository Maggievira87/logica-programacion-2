function pedirTemperatura() {
    let celsius;
    do {
        celsius = prompt("Ingresa la temperatura en grados Celsius:");
        celsius = Number(celsius);

        if (isNaN(celsius)) {
            console.log("Error: El valor ingresado no es un número válido.");
            alert("Error: El valor ingresado no es un número.");
        }

    } while (isNaN(celsius));

    let fahrenheit = (celsius * 9 / 5) + 32;
    let kelvin = celsius + 273.15;

    console.log(`Grados Kelvin: ${kelvin}`);
    console.log(`Grados Fahrenheit: ${fahrenheit}`);

    document.getElementById("kelvin").textContent = `Grados Kelvin: ${kelvin}`;
    document.getElementById("fahrenheit").textContent = `Grados Fahrenheit: ${fahrenheit}`;
}

pedirTemperatura();

document.getElementById("nuevo").addEventListener("click", pedirTemperatura);