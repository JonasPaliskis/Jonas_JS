const asyncHandler = require("express-async-handler");
const Post = require("../models/Post.js");




// @description-  Create Post
// @route-        "POST"  ~/post/create
// @access-       PRIVITE admin


const createPost = asyncHandler(
    async(req, res) => {
        const {mealName, description, price} = req.body;

        if(!req.body.mealName || !req.body.description || !req.body.price ) {
            res.status(400);
            throw new Error("Please fill require fields");
        }

        const post = await Post.create({
            mealName: req.body.mealName,
            description: req.body.description,
            price: req.body.price,
            imageUrl: req.body.imageUrl,
            rating: 0,
            catID: req.body.catID,
            userID: req.user.id,
        });
        res.status(200).json(post);
    }
);



// @description-  get all Category's Posts
// @route-        "GET"  ~post/category/:catID
// @access-       PUBLIC

const getAllCatPosts = asyncHandler(async(req, res) => {

    let { catID } = req.params;

    catID = catID.trim();

    const posts = await Post.find({catID: catID});

    res.status(200).json(posts);
});


// @description-  get one Post
// @route-        "GET"  ~/post/:id
// @access-       PUBLIC

const getOnePost = asyncHandler(async (req, res) => {

    let { id } = req.params;

    id = id.trim();

    console.log("Got ID:", JSON.stringify(id));
    const post = await Post.findById(id);

    if (!post) {
        res.status(404);
        throw new Error("Post not found");
    }

    res.status(200).json(post);
    
});


// @description-  get all Posts
// @route-        "GET"  ~/post/all
// @access-       PUBLIC

const getAllPosts = asyncHandler( async (req, res) => {

    const allPosts = await Post.find({});
    res.status(200).json(allPosts);
    }
);


// @description-  Update Post
// @route-        "PUT"  ~/post/:id
// @access-       PRIVITE admin

const updatePost = asyncHandler( async(req, res) => {

    let { id } = req.params;

    id = id.trim();

    const post = await Post.findById(id);

    if(!post){
        res.status(404);
        throw new Error("Post not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(post.userID.toString() !== req.user.id && req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    if(req.user.role === "admin" || post.userID.toString() === req.user.id){
        // console.log("-------------------------------------Updating Post");
        const updatePost = await Post.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        // console.log("-------------------------------------Updating Post");

        res.status(200).json(updatePost);
    }
});

// @description-  add like to a Post
// @route-        "PUT"  ~/post/like/:id
// @access-       PRIVITE admin

const likePost = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const post = await Post.findById(id);
  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  if (!req.user) {
    res.status(401);
    throw new Error("User not authenticated");
  }

  const updatedPost = await Post.findByIdAndUpdate(
    id,
    { $inc: { rating: 1 } },
    { new: true }
  );

  res.status(200).json(updatedPost);
});


// @description-  add like to a Post
// @route-        "PUT"  ~/post/dislike/:id
// @access-       PRIVITE admin

const dislikePost = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const post = await Post.findById(id);
  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  if (!req.user) {
    res.status(401);
    throw new Error("User not authenticated");
  }

  const updatedPost = await Post.findByIdAndUpdate(
    id,
    { $inc: { rating: -1 } },
    { new: true }
  );

  res.status(200).json(updatedPost);
});



// @description-  Delete Posts
// @route-        "DELETE"  ~/post/:id
// @access-       PRIVITE admin

const deletePost = asyncHandler( async(req, res) => {

    let { id } = req.params;

    id = id.trim();

    const post = await Post.findById(id);

    if(!post){
        res.status(404);
        throw new Error("Post not found");
    }

    if(!req.user){
        res.status(404);
        throw new Error("User not found");
    }

    if(post.userID.toString() !== req.user.id && req.user.role !== "admin") {
        res.status(401);
        throw new Error("User not authorized");

    }

    await Post.findByIdAndDelete(req.params.id);

        res.status(200).json({id: req.params.id});
});


module.exports = { 
    createPost, 
    // getAllMyAds, 
    getAllCatPosts, 
    getOnePost, 
    getAllPosts, 
    updatePost, 
    deletePost,
    likePost,
    dislikePost
};
