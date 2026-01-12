import { Router } from "express";
import { followers } from "../utils/data.mjs";

const router = Router();

router.get('/',(req,res)=>{
    res.json(followers);
})

router.post('/', (req, res) => {
  const { id, username } = req.body;
  if (!id || !username) {
    return res.status(404).send({ msg: "Username and id not found" })
  }

  const alreadyFollowing = followers.find(follower => follower.id === id);
  if (alreadyFollowing) {
    return res.status(409).send({ msg: "Already Following" });
  }
  const newFollowing = { id, username };
  followers.push(newFollowing);

  res.status(201).send({
    msg: "Following",
    follower:newFollowing
  })
})

router.delete('/:id',(req,res)=>{
    const index = followers.findIndex(follower=>follower.id == req.params.id);
    if(index == -1){
        return res.status(404).send({msg:"Follower not found"})
    }

    const remove = followers.splice(index,1);
    res.json(remove[0])
})

export default router;