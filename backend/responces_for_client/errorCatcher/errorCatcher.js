export const errorChatcher = (instance, defaultErr = null) => (error) =>{
    if(error instanceof instance){
        return error.report()
    }else{
        console.log(error)
        return defaultErr.report()
    }
}