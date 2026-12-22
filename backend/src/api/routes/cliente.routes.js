import { Router } from "express";
import * as c from "../controllers/cliente.controller.js";
import { isAuth, isAdmin } from "../../middlewares/auth.js";
import { TIPOS_DOCUMENTO } from "../models/Cliente.js";
import { subirDocumentos } from "../../middlewares/upload.js";

const router = Router();
router.get("/me", isAuth, c.getMiPerfil);
router.put("/me", isAuth, subirDocumentos.fields(TIPOS_DOCUMENTO.map((name) => ({ name, maxCount: 1 }))), c.guardarMiPerfil);
router.get("/:id/documentos", isAuth, isAdmin, c.getDocumentos);
export default router;

