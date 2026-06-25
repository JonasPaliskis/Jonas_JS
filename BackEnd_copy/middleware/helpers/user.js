const jwt  = require("jsonwebtoken");
const User = require("../../models/User.js");

const NOT_AUTHORIZED = "User not authorized";
const NOT_AUTHORIZED_NOTOKEN = "User not authorized, token not found";

async function getUser(req){
    console.log("helpers user.js  ------", req.headers.authorization);
    if(
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
      ){
        try{
            const token = req.headers.authorization.split(" ")[1];  
            // "Bearer hfg4d5647sg6" --> split(" ") --> {"Bearer", "hfg4d5647sg6"}

            if(!token){
                return {status: 401 + "user ", response: NOT_AUTHORIZED_NOTOKEN};
            }


            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            const user = await User.findById(decoded.id).select("-password");

            return {status: 200, response: user};

        } catch(err){

            console.log(err);
            return {status: 401 + "user ", response: NOT_AUTHORIZED + "20"};
        }
    }
    return {status: 401 + "user ", response: NOT_AUTHORIZED + "33"};
};

module.exports = {getUser, NOT_AUTHORIZED};