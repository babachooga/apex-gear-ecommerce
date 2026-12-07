import * as patch from "./patchPoolFunc.js"
import { Response } from "../../responces_for_client/Responces/Responce.js"
import { extractToken } from "../../utilits.js"
import { verifyJWT } from "../../JsonWebToken/jwt.js"
import { error }from "../../responces_for_client/Errors/error.js"
import { numberScheme } from "../schemes/generalSchemes.js"

export const patchMapping = {
    basket: async (req, body, productId) => {
        const token = extractToken(req.headers.authorization);
        const userObject = verifyJWT(token, process.env.JWT_SECRET);

        const id_product = +productId
        const newQuantity = +body.quantity
        
        if(!numberScheme.isValidSync(id_product)){
            throw new error.ClientError(400, "product id is not defiend");
        }
        if(!numberScheme.isValidSync(newQuantity)){
            throw new error.ClientError(400, "invalid product quantity");
        }
        if(!userObject){
            throw new error.ClientError(401, "not authorized");
        }

        const query = await patch.adjustProductAmount(userObject.id, id_product, newQuantity);
        return new Response(204, query);
 
    },
    unknown: () => new Response(404)
}