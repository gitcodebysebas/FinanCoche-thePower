import { Router } from "express";
import * as c from "../controllers/solicitud.controller.js";
import { TIPOS_DOCUMENTO } from "../models/Cliente.js";
import { subirDocumentos } from "../../middlewares/upload.js";
import { isAuth, isAdmin } from "../../middlewares/auth.js";

const router = Router();
router.post("/", isAuth, c.postSolicitud);
router.get("/mias", isAuth, c.getMisSolicitudes);
router.get("/", isAuth, isAdmin, c.getSolicitudes);
router.patch("/:id", isAuth, isAdmin, c.resolverSolicitud);
router.patch("/:id/fiador", isAuth, subirDocumentos.fields(TIPOS_DOCUMENTO.map((name) => ({ name, maxCount: 1 }))), c.añadirFiador);
router.get("/:id/fiador/documentos", isAuth, isAdmin, c.getDocumentosFiador);
export default router;
