import { fileURLToPath } from "node:url";

// Carpeta src/data, donde están los CSV
export const DATA_DIR = fileURLToPath(new URL("../data", import.meta.url));
