import { Router } from "express";
import { stories } from "../utils/data.mjs";

const router = Router();

router.get('/',(req,res)=>{
  res.json(stories);
})

router.get('/:id',(req,res)=>{
    const story = stories.find(story => story.id === req.params.id)
    story ? res.send(story) : res.status(404).send({msg:"Not found"});
})

export default router;