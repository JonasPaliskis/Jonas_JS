const asyncHandler = require("express-async-handler");
const Category = require("../models/Category.js");


// @description-  Create category
// @route-        "POST"  ~/cat/create
// @access-       PRIVITE admin

const createCat = asyncHandler(
    async(req, res) => {

        if(!req.body.title) {
            res.status(400);
            throw new Error("Please add require title");
        }

        const category = await Category.create({
            title:  req.body.title,
            userID: req.user.id,
        });
        res.status(200).json(category);
    }
);


// @description-  get one category
// @route-        "GET"  ~/cat/:id
// @access-       PUBLIC

const getOneCat = asyncHandler(async (req, res) => {

    let { id } = req.params;

    id = id.trim();

    console.log("Get One Category ID:", JSON.stringify(id));

    const category = await Category.findById(id);

    if (!category) {
        res.status(404);
        throw new Error("category not found");
    }

    res.status(200).json(category);

    // ----------------------------------------------------
    
});


// @description-  get all categories
// @route-        "GET"  ~/cat/all
// @access-       PUBLIC

const getAllCat = asyncHandler( async (req, res) => {
    const allCat = await Category.find({});
    res.status(200).json(allCat);

    }

);


// @description-  Update cat
// @route-        "PUT"  ~/cat/:id
// @access-       PRIVITE admin

const updateCat = asyncHandler( async(req, res) => {
    
    let { id } = req.params;
    id = id.trim();  
    const category = await Category.findById(id);

    if(!category){
        res.status(404);
        throw new Error("Category not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    if(req.user.role === "admin"){
        let { id } = req.params;
        id = id.trim();
        const updateCat = await Category.findByIdAndUpdate(id, req.body, {
            new: true,
        });


        res.status(200).json(updateCat);
    }
});


// @description-  delete category
// @route-        "DELETE"  ~/cat/:id
// @access-       PRIVITE admin

const deleteCat = asyncHandler( async(req, res) => {

    let { id } = req.params;

    id = id.trim();

    const category = await Category.findById(id);
    
    if(!category){
        res.status(404);
        throw new Error("Category not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    await Category.findByIdAndDelete(req.params.id);


        res.status(200).json({

            id: req.params.id
        });
    

});


module.exports = { 
    createCat,
    getAllCat,
    getOneCat,
    updateCat,
    deleteCat
};
