import { Router } from "express";
import { profilek } from "../utils/data.mjs"

const router = Router();

router.get('/',(req,res)=>{
  res.send(profilek);
})

router.put('/',(req,res)=>{
  const {username,profile} = req.body;

  if(!username || !profile){
    return res.status(400).send({msg:"Update failed"});
  }
  profilek.username = username;
  profilek.profile = profile;

  return res.status(201).send({msg:"Updated"});
  })

export default router;