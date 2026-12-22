import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import categoriesRouter from "./categories";
import brandsRouter from "./brands";
import adminRouter from "./admin";
import imagesRouter from "./images";
import contactRouter from "./contact";
import storeRouter from "./store";
import chatRouter from "./chat";
import ttsRouter from "./tts";

const router: IRouter = Router();

router.use(healthRouter);
router.use(productsRouter);
router.use(categoriesRouter);
router.use(brandsRouter);
// Cart/orders band hain: website par price nahi, saari enquiry WhatsApp par (task #68).
router.use(adminRouter);
router.use(imagesRouter);
router.use(contactRouter);
router.use(storeRouter);
router.use(chatRouter);
router.use(ttsRouter);

export default router;
