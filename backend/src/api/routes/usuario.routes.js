import { Router } from "express";
import * as c from "../controllers/usuario.controller.js";
import { isAuth, isAdmin } from "../../middlewares/auth.js";
import { subirAvatar } from "../../middlewares/upload.js";

const router = Router();
router.post("/register", subirAvatar.single("userImg"), c.register);
router.post("/login", c.login);
router.get("/", isAuth, isAdmin, c.getUsuarios);
router.patch("/:id/role", isAuth, isAdmin, c.cambiarRol);
router.delete("/:id", isAuth, c.deleteUsuario);
router.get("/me", isAuth, c.getMe);
export default router;
