     //FUNCIÓN PARA CALCULAR EL ÁREA DEL TRIÁNGULO
      function calcularTriangulo() {
        const base = Number(prompt("Ingresa la base del triángulo: "));
        //CONDICIONAR QUE NO ACEPTE CAMPOS VACÍOS
         if(base === 0 || base < 0 || base === "" ) {
          alert("Debes rellenar todos los espacios");
          return;
        }
        const altura = Number(prompt("Ingresa la altura del triángulo: "));
       if(altura === 0 || altura < 0 || altura === "" ) {
          alert("Debes rellenar todos los espacios");
          return;
        }
        const area = (base * altura)/2;
        alert("El área del triángulo es: " + area.toFixed(2));
       }
      //FUNCIÓN PARA LLAMAR A LA CLASE OCULTA Y QUE SE MUESTRE EN PANTALLA
      function volumenEsfera() {
        document.getElementById("esfera").classList.toggle("oculto");
        
      }
      //FUNCIÓN PARA CALCULAR EL VOLUMEN DE LA ESFERA
      function calcularVolumen() {
        const radio = Number(document.getElementById("Radio").value);
        //CONDICIONAMIENTO PARA QUE NO SE ACEPTEN ESPACIOS VACÍOS
        if(radio === 0 || radio < 0) {
          alert("Debes rellenar todos los espacios");
          return;
        }
        const cubo = Math.pow(radio, 3);
        const volumen = ((cubo*4)*Math.PI)/3;
        document.getElementById("datos").innerHTML = "El volumen de la esfera es: " + volumen.toFixed(2) + "<br>";
      }
      //FUNCIÓN PARA MANDAR A LLAMAR A LA CLASE OCULTA
     function conversionDivisas() {
        document.getElementById("monedas").classList.toggle("oculto");
     }
     //FUNCIÓN PARA LA CONVERSION DE dólares a pesos
     function convertirPaD(){
      const pesos = Number(document.getElementById("conversion").value);
        if(pesos === 0 || pesos < 0) {
          alert("Debes rellenar todos los espacios");
          return;
        }
      const dolar = pesos * 17.13;
      document.getElementById("datos2").innerHTML = "La cantidad en pesos es: " + dolar.toFixed(2) + "<br> <br><br><br><br>";
     }
     //FUNCIÓN PARA CONVERTIR PESOS A DÓLARES
     function convertirDaP() {
      const dolares = Number(document.getElementById("conversion").value);
      if(dolares === 0 || dolares < 0) {
          alert("Debes rellenar todos los espacios");
          return;
        }
      const peso = dolares / 17.13;
      document.getElementById("datos2").innerHTML = "La cantidad en dólares es: " + peso + "<br> <br>";
     }

     //FUNCIÓN PARA LIMPIAR LOS DATOS
     function borrarDatos(){
      document.getElementById("conversion").value = "";
      document.getElementById("Radio").value = "";
      document.getElementById("datos").innerHTML = "";
      document.getElementById("datos2").innerHTML = "";
     }

