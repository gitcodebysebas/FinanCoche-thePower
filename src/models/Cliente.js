import { fileURLToPath } from "node:url";

// Carpeta backend/data, donde están los CSV exportados del Excel
export const DATA_DIR = fileURLToPath(new URL("../../data/", import.meta.url));
