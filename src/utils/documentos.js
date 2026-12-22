export const DOCUMENTOS = [
  { tipo: "dniDelante", etiqueta: "DNI (delante)" },
  { tipo: "dniDetras", etiqueta: "DNI (detrás)" },
  { tipo: "nomina", etiqueta: "Nómina" },
];

export const documentacionCompleta = (perfil) =>
  DOCUMENTOS.every(({ tipo }) => perfil?.tiposDocumentos?.includes(tipo));
