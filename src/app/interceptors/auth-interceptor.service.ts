import { HttpEventType, HttpHandler, HttpHandlerFn, HttpRequest } from "@angular/common/http";

export function authInterceptor(req:HttpRequest<any>,next:HttpHandlerFn){

    console.log(req)

    let modeifiesReq=req
    if(req.method=="post"){
        modeifiesReq=req.clone({
            headers:req.headers.append("content-type","application/json")
        })
    }

}
//     return next(modeifiesReq).pipe(
//         tap((event)=>{
//             if(event.type==HttpEventType.Response){
//                 console.log(event)
//                 if(event.status==200){

//                 }else if(event.status==500){}
//             }
//         })
//     )

// }