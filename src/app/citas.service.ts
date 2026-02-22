import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { ResponseModel } from './model/response.metadata';
import { map, Observable } from 'rxjs';
import { ICita } from './model/cita.metadata';
import { IVehiculo } from './model/vehiculo.metadata';


@Injectable({
  providedIn: 'root'
})
export class CitasService {


  resource: string = environment.generalApi;
  generalApi = this.resource;
  paramsHttp: HttpParams = new HttpParams();
  headerHttp: HttpHeaders = new HttpHeaders();

  constructor(private _http: HttpClient) {

  }



  public obtenerCita(placa: string): Observable<ResponseModel<Array<ICita>>> {

    this.headerHttp = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this._http.get<ResponseModel<Array<ICita>>>(`${this.generalApi}/transactionCitas/cita/lista/${placa}`, { headers: this.headerHttp }).pipe(map(r => r));
  }


  public guardarVehiculo(vehiculo: IVehiculo): Observable<ResponseModel<number>> {

    this.headerHttp = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this._http.post<ResponseModel<number>>(`${this.generalApi}/transactionCitas/vehiculo`, JSON.stringify(vehiculo), { headers: this.headerHttp }).pipe(map(r => r));
  }


  public guardarCita(cita: ICita): Observable<ResponseModel<number>> {

    this.headerHttp = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this._http.post<ResponseModel<number>>(`${this.generalApi}/transactionCitas/cita`, JSON.stringify(cita), { headers: this.headerHttp }).pipe(map(r => r));
  }
}
