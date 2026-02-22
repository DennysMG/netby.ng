import { IVehiculo } from "./vehiculo.metadata";

export interface ICita {


    secuencial:number;
    fechaCita?:Date;
    descripcion?:string;
    secuencialVehiculo?:number;
    fechaRegistro?:Date;
    fechaActualiza?:Date;
    activo?:Boolean;
    usuarioRegistra?:String;
    usuarioActualiza?:String;
    Vehiculo?:IVehiculo;

}