# 🚗 FinanCoche

Aplicación **Full Stack** para comprar, vender y financiar coches de segunda mano. Combina un concesionario online con un pequeño servicio **fintech**: simulador de cuotas, envío de documentación, estudio de la financiación y fiador.

> Proyecto académico (thePower). Los datos son de ejemplo y no se ofrecen productos financieros reales.

## 📌 El problema y a quién va dirigido

Quien busca coche suele ver el precio, pero no cuánto pagará cada mes, y no sabe en qué estado está su financiación. FinanCoche muestra la cuota desde el catálogo y permite seguir la solicitud.

Está pensado para particulares que quieren **comprar** un coche financiado, **vender** el suyo o **financiar** uno que ya han elegido fuera de la web.

##  Demo

## ✨ Funcionalidades

**Visitante**
- Catálogo con filtros por marca, año, combustible, precio máximo y cuota máxima.
- Ficha de cada coche con calculadora de financiación (entrada y plazo).
- Simulador: calcula la cuota de un precio, o el coche que permite una cuota.
- Registro (con foto de perfil opcional) e inicio de sesión.

**Usuario**
- Favoritos.
- Publicar un coche con fotos, editarlo o eliminarlo.
- Perfil financiero con DNI (delante y detrás) y nómina.
- Solicitar la compra o la financiación de un coche del catálogo, o financiar uno propio.
- Seguir el estado: **En estudio**, **Aprobada** o **Rechazada**.
- Añadir un fiador si la financiación es rechazada.

**Administrador**
- Aprobar o rechazar los coches publicados.
- Aprobar o rechazar solicitudes y marcar coches como vendidos.
- Consultar la documentación del cliente y del fiador.

## 💶 La parte fintech

Las cuotas usan el **sistema de amortización francés** (cuota constante), con un **TIN fijo del 6 %**:

```
cuota = C · i / (1 − (1 + i)^−n)
```

`C` es el importe financiado, `i` el interés mensual (0,06 / 12) y `n` el número de meses.

- Las tarjetas muestran la cuota a 60 meses con el 100 % financiado y con un 20 % de entrada.
- El plazo se puede ajustar de 24 a 96 meses.
- El simulador incluye un gráfico anual de capital e intereses.
- Las cifras son orientativas, sin comisiones ni seguros.

## 🛠️ Tecnologías

| Parte | Herramientas |
|---|---|
| Frontend | React 19, Vite, React Router, Axios |
| Formularios | React Hook Form, Zod |
| Interfaz | CSS con variables, Recharts, React Hot Toast |
| Backend | Node.js, Express 5 |
| Base de datos | MongoDB Atlas, Mongoose |
| Archivos | Cloudinary, Multer, multer-storage-cloudinary |
| Seguridad | bcrypt, JSON Web Token, CORS, express-rate-limit |
| Calidad | ESLint |

## 🧱 Arquitectura

```
├── backend/
│   ├── index.js
│   └── src/
│       ├── api/          # models, controllers, routes
│       ├── config/       # MongoDB, Cloudinary, rutas de datos
│       ├── data/         # CSV
│       ├── middlewares/  # autenticación, subidas, errores
│       ├── seeds/        # carga de datos
│       └── utils/        # lectura de CSV y archivos
└── src/
    ├── components/       # componentes reutilizables
    ├── context/          # sesión y favoritos
    ├── features/         # simulador (componentes, hook y cálculos)
    ├── hooks/            # useApi, useAuth, useFavoritos
    ├── layouts/          # navbar, contenido y footer
    ├── pages/            # públicas, usuario, admin e información
    ├── routes/           # rutas protegidas
    ├── services/         # llamadas a la API
    ├── styles/style.css  # variables de diseño
    └── utils/
```

### Hooks y React

| Recurso | Para qué se usa |
|---|---|
| `useReducer` | Simulador: los controles dependen unos de otros |
| `useMemo` | Recalcular el cuadro de amortización solo cuando cambian los datos |
| `useCallback` | Mantener estables las peticiones y la función de recarga |
| Context API | Compartir la sesión y los favoritos |
| Hooks propios | `useApi`, `useAuth`, `useFavoritos`, `useSimulador` |
| `lazy` + `Suspense` | Cargar el simulador y su librería de gráficos solo al visitarlo |

## 🗄️ Base de datos

| Colección | Contenido | Relaciones |
|---|---|---|
| `usuarios` | Cuenta, rol y favoritos | favoritos → vehículos |
| `clientes` | Perfil financiero y documentos | → usuario |
| `vehiculos` | Datos, fotos, revisión y estado | propietario → usuario |
| `solicitudes` | Compra o financiación, estado y fiador | → usuario, cliente, vehículo |

### De Excel a MongoDB

Los datos parten de un Excel exportado a **CSV** (`backend/src/data/`), que se lee con `fs` y se carga mediante semillas:

| Archivo | Registros |
|---|---|
| `vehiculos.csv` | 40 |
| `clientes.csv` | 30 |
| `solicitudes.csv` | 40 |

La columna `imagen` de `vehiculos.csv` contiene el enlace de Cloudinary de cada foto.

## ☁️ Cloudinary

| Carpeta | Contenido | Acceso |
|---|---|---|
| `coches/usuarios` | Fotos de perfil | Público |
| `coches/vehiculos` | Fotos subidas al vender | Público |
| `coches/documentos` | DNI y nóminas | Privado, con enlaces de 10 minutos |

Los archivos se envían como `FormData`, con un máximo de 5 MB cada uno.

## 🚀 Instalación

**Requisitos:** Node.js 22.13 o superior, una base de datos en MongoDB Atlas y una cuenta de Cloudinary.

```bash
git clone https://github.com/gitcodebysebas/FinanCoche-thePower.git
cd FinanCoche-thePower
npm install
cd backend
npm install
```

### Variables de entorno

Copia `backend/.env.example` como `backend/.env` y rellénalo:

```env
MONGO_URI=mongodb+srv://USUARIO:CONTRASENA@CLUSTER.mongodb.net/financoche
JWT_SECRET=una-frase-larga-y-aleatoria
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
FRONT_URL=http://localhost:5173
PORT=3000
SEED_ADMIN_PASSWORD=minimo-8-caracteres
SEED_USER_PASSWORD=minimo-8-caracteres
```

En la carpeta principal, crea otro `.env`. El puerto debe coincidir con `PORT`:

```env
VITE_API_URL=http://localhost:3000/api
```

> Los archivos `.env` no se suben a GitHub.

### Arranque

En una terminal:

```bash
cd backend
npm run seed   # ⚠️ borra las colecciones y vuelve a cargar los datos
npm run dev
```

En otra, desde la carpeta principal:

```bash
npm run dev
```

La web se abre en `http://localhost:5173`.

### Cuentas de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | `admin@concesionario-demo.es` | La de `SEED_ADMIN_PASSWORD` |
| Usuario | `lucia.romero1@correo-demo.es` | La de `SEED_USER_PASSWORD` |

## 🔌 API

Prefijo: `/api`. 🔒 requiere sesión y 👑 requiere ser administrador.

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/usuarios/register` | Registro |
| POST | `/usuarios/login` | Inicio de sesión |
| GET | `/usuarios/me` 🔒 | Mi usuario |
| GET | `/usuarios/me/favoritos` 🔒 | Mis favoritos |
| PUT, DELETE | `/usuarios/me/favoritos/:id` 🔒 | Guardar o quitar favorito |
| DELETE | `/usuarios/:id` 🔒 | Eliminar cuenta (propia o, el admin, cualquiera) |
| GET | `/usuarios` 👑 | Listar usuarios |
| PATCH | `/usuarios/:id/role` 👑 | Cambiar rol |
| GET | `/vehiculos` | Catálogo |
| GET | `/vehiculos/:id` | Detalle |
| GET | `/vehiculos/mios` 🔒 | Mis coches |
| POST | `/vehiculos` 🔒 | Publicar coche |
| PATCH, DELETE | `/vehiculos/:id` 🔒 | Editar o eliminar |
| GET | `/vehiculos/pendientes` 👑 | Coches por revisar |
| PATCH | `/vehiculos/:id/revision` 👑 | Aprobar o rechazar coche |
| GET, PUT | `/clientes/me` 🔒 | Perfil financiero y documentos |
| GET | `/clientes/:id/documentos` 👑 | Ver documentos |
| POST | `/solicitudes` 🔒 | Crear solicitud |
| GET | `/solicitudes/mias` 🔒 | Mis solicitudes |
| GET | `/solicitudes` 👑 | Todas las solicitudes |
| PATCH | `/solicitudes/:id` 👑 | Aprobar o rechazar |
| PATCH | `/solicitudes/:id/fiador` 🔒 | Añadir fiador |
| GET | `/solicitudes/:id/fiador/documentos` 👑 | Documentos del fiador |

## 🔐 Seguridad

- Contraseñas cifradas con bcrypt.
- Sesión con JWT (caduca en 1 día) y rutas protegidas por rol.
- Límite de 5 intentos de login fallidos cada 15 minutos.
- Documentos privados en Cloudinary.

## 🧭 Posibles mejoras

- Despliegue del frontend y del backend.
- Tests automatizados.
- Eliminar la cuenta desde la web.
- Avisos por correo al cambiar el estado de una solicitud.

## 👤 Autor

**Juan Sebastián Pineda González** · [@gitcodebysebas](https://github.com/gitcodebysebas)
