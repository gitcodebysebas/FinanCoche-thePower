import { Router } from "express";
import * as c from "../controllers/usuario.controller.js";
import { isAuth, isAdmin } from "../../middlewares/auth.js";
import { subirAvatar } from "../../middlewares/upload.js";
import rateLimit from "express-rate-limit";

const limiteLogin = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    limit: 5,                 // 5 fallos por IP
    skipSuccessfulRequests: true,
    message: { message: "Demasiados intentos. Prueba en 15 minutos." },
});

const router = Router();
router.post("/register", subirAvatar.single("userImg"), c.register);
router.post("/login", limiteLogin, c.login);
router.get("/", isAuth, isAdmin, c.getUsuarios);
router.patch("/:id/role", isAuth, isAdmin, c.cambiarRol);
router.delete("/:id", isAuth, c.deleteUsuario);
router.get("/me", isAuth, c.getMe);
router.get("/me/favoritos", isAuth, c.getFavoritos);
router.put("/me/favoritos/:id", isAuth, c.addFavorito);
router.delete("/me/favoritos/:id", isAuth, c.removeFavorito);
export default router;
