import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import membershipRouter from "./membership";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(membershipRouter);
router.use(adminRouter);

export default router;
