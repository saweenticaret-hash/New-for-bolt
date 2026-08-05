import { Router, type IRouter } from "express";
import healthRouter from "./health";
import chamberRouter from "./chamber";

const router: IRouter = Router();

router.use(healthRouter);
router.use(chamberRouter);

export default router;
