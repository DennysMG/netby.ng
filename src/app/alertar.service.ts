import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertsService {

  constructor() { }

  errorMsg(text?: string) {

    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: text ? `${text}!` : 'Error al procesar la petición!',
      confirmButtonText: "Continuar"
    })
  }

   success(text?: string) {

    Swal.fire({
      icon: 'success',
      title: 'OK',
      text: "Proceso correcto",
      confirmButtonText: "Continuar"
    })
  }

  loadProcess() {

    Swal.fire({
      title: 'App',
      html: '<h3>Procesando información</h3>',
      timerProgressBar: false,
      didOpen: () => {
        Swal.showLoading()
      }
    });
  }

  loadClose(){

    Swal.close();
  }
}