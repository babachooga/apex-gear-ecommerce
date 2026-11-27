export const errorChatcher = (instance, defaultErr = null) => (error) =>{
    if(error instanceof instance){
        return error.report()
    }else{
        console.log(error)
        return defaultErr.report()
    }
}

import { Response } from "../Responces/Responce.js"

export const asyncSafeExecutor = (instance, defaultError) => (callback, ...params) => {
    try{
        return callback.call(null,...params);
    }catch(error){
        if(error instanceof instance){
            const data = error.report()
            return new Response(data.status,data.body,data.headers);
        }
        return defaultError
    }
}

    

