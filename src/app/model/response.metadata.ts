export class ResponseModel<T>{

/**
 *
 */
constructor(
    public correcto:boolean, 
    public codigoError?:string, 
    public detalle?:string[], 
    public error?:string[],
    public anexo?:T,
    public mensaje?:string
    ) {
        
        
}
}