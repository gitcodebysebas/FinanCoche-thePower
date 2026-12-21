import { Router } from "express";
import * as c from "../controllers/cliente.controller.js";
import { isAuth, isAdmin } from "../../middlewares/auth.js";
import { subirDocumentos } from "../../middlewares/upload.js";

const router = Router();
router.get("/me", isAuth, c.getMiPerfil);
router.put("/me", isAuth, subirDocumentos.array("documentos", 5), c.guardarMiPerfil);
router.get("/:id/documentos", isAuth, isAdmin, c.getDocumentos);
export default router;
