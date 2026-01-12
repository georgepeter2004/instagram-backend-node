import { Router } from "express";
import postRouter from './posts.mjs'
import storiesRouter from './stories.mjs'
import suggestionsRouter from './suggestions.mjs'
import profileRouter from './profilek.mjs'
import followersRouter from "./followers.mjs";


const router = Router();

router.use('/posts',postRouter);
router.use('/story',storiesRouter);
router.use('/suggestion',suggestionsRouter);
router.use('/profilek',profileRouter);
router.use('/followers',followersRouter);

export default router;