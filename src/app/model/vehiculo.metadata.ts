import { ICita } from "./cita.metadata";

export interface IVehiculo{


    secuencial:number;
    placa?:string;
    detalle?:string;
    fechaRegistro?:Date;
    fechaActualiza?:Date;
    activo?:Boolean;
    usuarioRegistra?:string;
    usuarioActualiza?:string;
    citas?:Array<ICita>;

}