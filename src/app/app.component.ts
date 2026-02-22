import { AfterViewInit, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { CitasService } from './citas.service';
import { ICita } from './model/cita.metadata';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import flatpickr from 'flatpickr';
import { Spanish } from 'flatpickr/dist/l10n/es';
import { AlertsService } from './alertar.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass']
})
export class AppComponent implements OnInit, AfterViewInit {


  serviciosCItas = inject(CitasService);
  alertas = inject(AlertsService);
  listadoCitas: ICita[] = [];
  formCitas: UntypedFormGroup = new UntypedFormGroup({});
  @ViewChild('datetimeInput') datetimeInput!: ElementRef;
  procesando: boolean = false;
  mensajeTabla:string = "Sin búsquedas";
  /**
   *
   */
  constructor(private readonly _fb: UntypedFormBuilder) {

  }

  ngAfterViewInit(): void {

    flatpickr(this.datetimeInput.nativeElement, {
      locale: Spanish,
      enableTime: true,
      dateFormat: "Y-m-d H:i",
      time_24hr: true,
      minDate: "today",
      minuteIncrement: 30,
      minTime: "08:00",
      maxTime: "14:00",

      disable: [
        function (date: any) {
          return (date.getDay() === 0 || date.getDay() === 6);
        }
      ],

      onChange: (selectedDates) => {
        if (selectedDates.length > 0) {
          const fechaISO = selectedDates[0].toISOString();
          this.formCitas.patchValue({ fecha: fechaISO });
        }
      }
    });
  }

  ngOnInit(): void {

    this.formCitas = this._fb.group({
      descripcion: new UntypedFormControl("", [Validators.required]),
      fecha: new UntypedFormControl("", [Validators.required]),
      placa: new UntypedFormControl("", [Validators.required]),
      desccripcionVehiculo: new UntypedFormControl("", [Validators.required]),
    });

  }

  guardarCita() {

    Object.values(this.formCitas.controls).forEach((control) => {

      control.markAsTouched();
    })

    if (!this.formCitas.valid) {

      return;
    }

    let cita: ICita = {

      secuencial: 0,
      descripcion: this.formCitas.controls["descripcion"].value,
      fechaCita: this.formCitas.controls["fecha"].value,
      usuarioRegistra: "dennys",
      usuarioActualiza: "dnnys",
      Vehiculo: {
        secuencial: 0,
        detalle: this.formCitas.controls["desccripcionVehiculo"].value,
        placa: this.formCitas.controls["placa"].value,
        usuarioActualiza: "dnnys",
        usuarioRegistra: "dennys"
      }

    };

    this.procesando = true;
    this.serviciosCItas.guardarCita(cita).subscribe({

      next: (response) => {

        this.alertas.success();
      },
      error: (error) => {
        this.alertas.errorMsg(error.error);
      },
      complete: () => {
        this.procesando = false;
        this.formCitas.reset();
      }
    });
  }



  Buscar() {

    if (!this.formCitas.controls["placa"].valid) {

      this.formCitas.controls["placa"].markAsTouched()
      return;
    }


    this.serviciosCItas.obtenerCita(this.formCitas.controls["placa"].value).subscribe({

      next: (datos) => {

        this.listadoCitas = datos.anexo as [];
        if(this.listadoCitas.length == 0)
          this.mensajeTabla =  `No se encontraron citas para esta placa ${this.formCitas.controls["placa"].value}`;
      }
    })
  }

}
