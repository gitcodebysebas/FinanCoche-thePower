import { Router } from "express";
import * as c from "../controllers/solicitud.controller.js";
import { isAuth, isAdmin } from "../../middlewares/auth.js";

const router = Router();
router.post("/", isAuth, c.postSolicitud);
router.get("/mias", isAuth, c.getMisSolicitudes);
router.get("/", isAuth, isAdmin, c.getSolicitudes);
router.patch("/:id", isAuth, isAdmin, c.resolverSolicitud);
export default router;
