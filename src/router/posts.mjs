import { Router } from "express";
import { posts } from "../utils/data.mjs";
const router = Router();

router.get('/',(req,res)=>{
    res.send(posts);
})

router.get("/:id",(req,res)=>{
    const post = posts.find((post) => post.id === req.params.id)
    post ? res.send(post) : res.status(404).send({msg:"Not found"});
})

export default router;