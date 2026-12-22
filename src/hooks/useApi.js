import { useCallback, useEffect, useState } from "react";
import { mensajeError } from "../services/http.js";

// peticion debe ser estable (función importada o envuelta en useCallback)
export function useApi(peticion) {
    const [estado, setEstado] = useState({ datos: null, error: null, cargando: true });
    const [version, setVersion] = useState(0);

    useEffect(() => {
        let vigente = true;
        peticion()
            .then((datos) => vigente && setEstado({ datos, error: null, cargando: false }))
            .catch((e) => vigente && setEstado({ datos: null, error: mensajeError(e), cargando: false }));
        return () => {
        vigente = false;
        };
    }, [peticion, version]);

    const recargar = useCallback(() => setVersion((v) => v + 1), []);
    return { ...estado, recargar };
}
