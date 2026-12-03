import { Response } from "../Responces/Responce.js"

export const asyncSafeExecutor =  (instance, defaultError) => async (callback, ...params) => {
    try{
        const responce = await callback.call(null,...params);
        return responce
    }catch(error){
        if(error instanceof instance){
            const data = error.report()
            return new Response(data.status, data.body, data.headers);
        }
        console.log(error)
        return defaultError
    }
}

    

