import { Router } from "express";
import * as c from "../controllers/vehiculo.controller.js";
import { isAuth, isAdmin } from "../../middlewares/auth.js";
import { subirFotos } from "../../middlewares/upload.js";

const router = Router();
router.get("/", c.getCatalogo);
router.get("/mios", isAuth, c.getMisVehiculos);
router.get("/pendientes", isAuth, isAdmin, c.getPendientes);
router.get("/:id", c.getVehiculo);
router.post("/", isAuth, subirFotos.array("imagenes", 6), c.postVehiculo);
router.patch("/:id", isAuth, c.updateVehiculo);
router.patch("/:id/revision", isAuth, isAdmin, c.revisarVehiculo);
router.delete("/:id", isAuth, c.deleteVehiculo);
export default router;
