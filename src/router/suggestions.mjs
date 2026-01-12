import { Router } from "express";
import { followers, suggestions } from "../utils/data.mjs"

const router = Router();

router.get('/', (req, res) => {
  res.send(suggestions);
})


export default router;