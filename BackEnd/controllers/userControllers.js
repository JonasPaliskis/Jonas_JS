const asyncHandler = require("express-async-handler");

const User = require("../models/User.js");
const bcryptjs = require("bcryptjs");


const generateToken = require("../function/generateToken.js");

// @description-  create user
// @route-        "POST"  ~/user/register
// @access-       PUBLIC

const registerUser = asyncHandler(
    async(req, res) =>{
        const {name, email, password} = req.body;

        if(!req.bodyname || !email || !password){
            res.status(400);
            throw new Error("Please fill all fileds");
        }

        
        // Tikrina ar yra toks vartotojas su tokiu Email
        const userEmailExist = await User.findOne({ email });
        const userNameExist = await User.findOne({ email });

        if(userEmailExist) {
            res.send(409);
            throw new Error("User Email already exist");
        }
        if(userNameExist) {
            res.send(409);
            throw new Error("User Name already exist");
        }

    // Hash password- kiek simboliu papildomai prideti uzsifruojant
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);


    const user = await User.create({
        userName:  name,
        userEmail: email,
        password: hashedPassword,
        role: "simple",
    });

    if(user){
        res.status(201).json({
            _id: user.id,
            userName: user.userName,
            userEmail: user.userEmail,
            role: user.role,
            token: generateToken(user.id),
        });
    } else {
        res.status(400);
        throw new Error("User cound not be created, tolken invalid");
    }
});



// @description-  user lodin
// @route-        "POST"  ~/user/login
// @access-       PUBLIC


const loginUser = asyncHandler( async (req, res) => {

    const {email, password} = req.body;

    // tikrina ar irasytas email ir password
    if(!email || !password){
        res.status(400);
        throw new Error("Pleaase fill all fields");
    }

    const user = await User.findOne({userEmail: email});

    if(user && (await bcryptjs.compare(password, user.password))) {

        res.json({
            _id: user.id,
            userName: user.userName,
            userEmail: user.userEmail,
            role: user.role,
            token: generateToken(user.id),
        });
    } else {
        res.status(400);
        throw new Error("Invalide user credentials");
    }
});



// @description-  Get one user
// @route-        "GET"  ~/users/:id
// @access-       PRIVITE

const getOneUser = asyncHandler(
    async (req, res) => {

        let { id } = req.params;
        
        id = id.trim();
    
        console.log("Got ID:", JSON.stringify(id));
    
        // if (!mongoose.Types.ObjectId.isValid(id)) {
        //     res.status(400);
        //     throw new Error("Invalid Ad ID");
        // }
    
        const user = await User.findById(id);
    
        if (!user) {
            res.status(404);
            throw new Error("User not found");
        }
    
        res.status(200).json(user);
});



// @description-  Get all users
// @route-        "GET"  ~/users/all
// @access-       PRIVITE

const getAllUsers = asyncHandler(
    async (req, res) => {
        const users = await User.aggregate([
            {
                $lookup: {
                    from: "ads",
                    localField: "_id",
                    foreignField: "userID",
                    as: "ads",
                },
            },
            {
                $match: { role: { $in: [ "simple", "admin" ] } },
            },
            {
                $unset: [ "password", "createdAt",  "updatedAt", "__v"],
            }
        ]);
        console.log();
        res.status(200).json(users);
});


// @description-  Edit User
// @route-        "PUT"  ~/users/:id
// @access-       PRIVITE 

const updateUser = asyncHandler( async(req, res) => {

    let { id } = req.params;
        
        id = id.trim();
    
        console.log("Got user ID to edit:", JSON.stringify(id));
        const user = await User.findById(id);
        

    if(!user){
        res.status(404);
        throw new Error("User not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("**** not found");
    }

    if(req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    if(req.user.role === "admin"){
        // console.log("-------------------------------------Updating User");
        
        let { id } = req.params;
        id = id.trim();
        const updateUser = await User.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true,

        });

        // console.log("-------------------------------------Updating User");

        res.status(200).json(updateUser);
    }
});


// @description-  Delete User
// @route-        "DELETE"  ~/users/:id
// @access-       PRIVITE admin


const deleteUser = asyncHandler( async(req, res) => {

    let { id } = req.params;

    id = id.trim();

    const user = await User.findById(id);
    
    if(!user){
        res.status(404);
        throw new Error("User not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("**** not found");
    }

    if(req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    await User.findByIdAndDelete(id);


        res.status(200).json({id: req.params.id});
    

});


module.exports = {
    registerUser, 
    loginUser, 
    getOneUser, 
    getAllUsers,
    updateUser,
    deleteUser
};