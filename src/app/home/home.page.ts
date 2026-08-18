import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ]
})
export class HomePage {

  pantalla: string = '0';

  primerNumero: number | null = null;

  operador: string | null = null;

  esperandoSegundoNumero: boolean = false;


  numero(valor: string) {

    if (
      this.pantalla === '0' ||
      this.pantalla === 'Error' ||
      this.esperandoSegundoNumero
    ) {

      this.pantalla = valor;

      this.esperandoSegundoNumero = false;

    } else {

      this.pantalla += valor;

    }

  }


  decimal() {

    if (
      this.esperandoSegundoNumero ||
      this.pantalla === 'Error'
    ) {

      this.pantalla = '0.';

      this.esperandoSegundoNumero = false;

      return;

    }

    if (!this.pantalla.includes('.')) {

      this.pantalla += '.';

    }

  }


  operacion(operador: string) {

    if (this.pantalla === 'Error') {
      return;
    }

    const numeroActual = Number(this.pantalla);

    if (this.primerNumero === null) {

      this.primerNumero = numeroActual;

    } else if (this.operador !== null) {

      const resultado = this.calcular(
        this.primerNumero,
        numeroActual,
        this.operador
      );

      this.pantalla = String(resultado);

      this.primerNumero = resultado;

    }

    this.operador = operador;

    this.esperandoSegundoNumero = true;

  }


  resultado() {

    if (
      this.primerNumero === null ||
      this.operador === null ||
      this.pantalla === 'Error'
    ) {

      return;

    }

    const segundoNumero = Number(this.pantalla);

    const resultado = this.calcular(
      this.primerNumero,
      segundoNumero,
      this.operador
    );

    this.pantalla = String(resultado);

    this.primerNumero = null;

    this.operador = null;

    this.esperandoSegundoNumero = true;

  }


  calcular(
    numero1: number,
    numero2: number,
    operador: string
  ): number {

    switch (operador) {

      case '+':
        return numero1 + numero2;

      case '-':
        return numero1 - numero2;

      case '×':
        return numero1 * numero2;

      case '÷':

        if (numero2 === 0) {

          this.pantalla = 'Error';

          return 0;

        }

        return numero1 / numero2;

      default:
        return numero2;

    }

  }


  trigonometria(tipo: string) {

    if (this.pantalla === 'Error') {
      return;
    }

    const grados = Number(this.pantalla);

    // JavaScript calcula seno, coseno y tangente en radianes.
    // Conversion de grados a radianes.
    const radianes = grados * Math.PI / 180;

    let resultado: number;

    switch (tipo) {

      case 'sin':

        resultado = Math.sin(radianes);

        break;


      case 'cos':

        resultado = Math.cos(radianes);

        break;


      case 'tan':

        // La tangente no existe en 90°, 270°, etc.
        if (Math.abs(Math.cos(radianes)) < 0.0000000001) {

          this.pantalla = 'Error';

          this.esperandoSegundoNumero = true;

          return;

        }

        resultado = Math.tan(radianes);

        break;


      default:

        return;

    }

    // Evita resultados como: 0.49999999999999994
    resultado = Number(resultado.toFixed(10));

    this.pantalla = String(resultado);

    this.esperandoSegundoNumero = true;

  }


  limpiar() {

    this.pantalla = '0';

    this.primerNumero = null;

    this.operador = null;

    this.esperandoSegundoNumero = false;

  }

}
