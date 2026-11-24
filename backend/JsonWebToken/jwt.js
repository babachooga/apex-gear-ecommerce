import jsonwebtoken from "jsonwebtoken";

export const createJWT = (userData, secret) => {
    return jsonwebtoken.sign(userData, secret);
};

export const verifyJWT = (JWT, secret) => {
    try{
        return jsonwebtoken.verify(JWT, secret); // Продумать логику функции.
    }catch(e){
        return false
    }
};

// const jwt = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6InVzZXIiLCJpYXQiOjE3OTU1MDIwMzR9.gm79PrCB2__68_LCT7mNQc-IlUqtZsBOG6IER5_e1H0"

// console.log(verifyJWT(jwt,"DF34edfw1Sfr72hhd3d25"))