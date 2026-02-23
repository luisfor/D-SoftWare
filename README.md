# 🚀 D-Software | Plataforma B2B & Generación de Leads

![D-Software Header](https://via.placeholder.com/1200x300.png?text=D-Software+Enterprise+Architecture) <!-- Replace with actual header image -->

Bienvenido al repositorio oficial de **D-Software**. Esta aplicación empresarial es una plataforma omnicanal diseñada para la exhibición de servicios B2B, atracción y retención de clientes mediante marketing de contenidos (Blog) y la captación de prospectos (Leads) a través de una experiencia de usuario inmersiva y un panel de administración seguro y dinámico.

---

## 📌 1. Descripción del Proyecto

**D-Software** no es solo una landing page; es un activo digital estratégico. Su propósito principal es servir como el motor de ventas y presencia digital para una empresa de desarrollo y consultoría de software.

*   **Público Objetivo**: Directores de Tecnología (CTO), CEOs, Gerentes de Innovación y líderes de startups que buscan escalar sus operaciones mediante software de clase mundial.
*   **Propuesta de Valor**: Ofrecer una vitrina de servicios técnicos con un rendimiento extraordinario (gracias a Next.js Server-Side Rendering) combinado con una gestión ágil de contenidos (Headless-style CMS en el backend) para educar al mercado y convertir visitas en leads calificados directamente a WhatsApp o Email Corporativo.

---

## 🧱 2. Arquitectura del Sistema

El proyecto sigue una arquitectura **Monorepo** moderna, desacoplando completamente la capa de presentación (Frontend) de la capa lógica y de persistencia de datos (Backend), permitiendo escalar ambos entornos de manera independiente.

### Diagrama de Comunicación

```text
[ Cliente Web / Navegador ] 
        │
   (HTTPS / JSON API)  ---> Protegido por validación en cliente (Zod + React Hook Form)
        │
[ Next.js 16 (Frontend) ]  <-- (Renderizado Híbrido: SSR & CSR)
        │
   (REST API / JWT)    ---> Peticiones asíncronas vía Axios con interceptores
        │
[ Node.js + Express 5 ]    <-- (Backend) Arquitectura Limpia (Controlador -> Servicio -> Repositorio)
        │
  (Sequelize ORM)
        │
[ MariaDB / MySQL ]        <-- (Base de Datos Relacional)
```

*   **Frontend**: Responsable exclusivo de la UI/UX, animaciones fluidas, renderizado optimizado para SEO y la gestión del estado global de autenticación (Context API + LocalStorage).
*   **Backend**: API RESTful robusta, encargada de la lógica de negocio, validación estricta de payloads de entrada, subida de medios (Multer), encriptado de claves y firma de tokens JWT.
*   **Base de Datos**: Base de datos relacional para garantizar la integridad y estructura transaccional de los usuarios, artículos del blog y configuraciones.

---

## 🛠️ 3. Stack Tecnológico

### Frontend (User Interface)
*   **Core**: Next.js 16 (App Router), React 19, TypeScript
*   **Estilos**: Tailwind CSS v4, CSS Modules
*   **Animaciones**: Framer Motion
*   **Formularios & Validación**: React Hook Form, Zod
*   **Peticiones HTTP**: Axios
*   **Componentes Ricos**: Swiper (Carruseles), React-Quill (Rich Text Editor)

### Backend (API Server)
*   **Core**: Node.js, Express 5.2, TypeScript
*   **ORM / Base de Datos**: Sequelize, MariaDB (o MySQL 8)
*   **Seguridad / Auth**: Bcrypt (Hashing), JsonWebToken (JWT), CORS
*   **Validación**: Zod (Validación de esquemas en subida)
*   **Manejo de Archivos**: Multer

---

## 📂 4. Estructura del Proyecto

```bash
/D-Software
│
├── /frontend               # Aplicación cliente (Next.js)
│   ├── /src
│   │   ├── /app            # Rutas de Next.js (Admin protegido, Blog dinámico, Public pages)
│   │   ├── /components     # UI Components (Reutilizables: Hero, Slider, Formularios, Sidebar)
│   │   ├── /context        # Contexto global (Autenticación)
│   │   ├── /lib            # Utilidades (Instancia API de Axios)
│   │   └── /hooks          # Custom React Hooks
│   │
│   ├── public/             # Assets estáticos (imágenes, logos)
│   └── package.json        
│
├── /backend                # Servidor API REST (Express)
│   ├── /src
│   │   ├── /config         # Configuración (Conexión Base de Datos, variables)
│   │   ├── /controllers    # Controladores de red (HTTP Req/Res)
│   │   ├── /middlewares    # Autenticación JWT, Manejo de Errores
│   │   ├── /models         # Modelos de Sequelize (User, Article, etc)
│   │   └── /routes         # Definición de endpoints REST
│   │
│   ├── /scripts            # Scripts de inicialización (Seeders, Sync DB)
│   └── package.json        
│
└── README.md
```

---

## ⚙️ 5. Configuración e Instalación

### Prerequisitos
*   Node.js v20+
*   NPM (v10+) o Yarn / PNPM
*   MariaDB o MySQL Server corriendo localmente (o en un contenedor Docker)

### Paso 1: Variables de Entorno

**En `/backend`** crea un archivo `.env`:
```env
PORT=3001
DB_HOST=127.0.0.1
DB_USER=root
DB_PASS=tu_password
DB_NAME=dsoftware_db
JWT_SECRET=tu_clave_secreta_super_segura
```

**En `/frontend`** crea un archivo `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_WHATSAPP_NUMBER=573160437913
```

### Paso 2: Configuración del Backend

Abre una terminal en la carpeta `/backend`:

```bash
cd backend
npm install
# Sincroniza las tablas en la Base de Datos
npm run db:sync
# Inserta el usuario administrador por defecto
npm run db:seed
# Inicia el servidor de desarrollo
npm run dev
```

El servidor backend estará corriendo en: `http://localhost:3001`

*(El usuario admin por defecto será `admin@dsoftware.com` con la clave predeterminada en el script seeder).*

### Paso 3: Configuración del Frontend

Abre otra terminal en la carpeta `/frontend`:

```bash
cd frontend
npm install
# Inicia el cliente web en desarrollo
npm run dev
```

La aplicación web estará disponible en: `http://localhost:3000`

---

## 🔐 6. Consideraciones de Seguridad

*   **Autenticación**: Basada en JWT pasados en los Headers (`Bearer Token`). Los tokens tienen tiempos de expiración y el frontend implementa **Auto-Logout** al vencer la sesión (protegiendo equipos de acceso compartido).
*   **Protección contra Ataques**:
    *   **Inyección SQL**: El uso riguroso del ORM (Sequelize) previene inyecciones.
    *   **Contraseñas Sólidas**: Bcrypt se encarga de salar (salt) y hashear las contraseñas; jamás se almacena texto plano.
    *   **Anti-Spam Básico**: Formularios con campos "Honeypot" ocultos para atrapar bots, y *rate limiting* simulado en cliente.
    *   **Protección XSS**: Next.js sanitiza inputs por defecto y se utilizó `dangerousSetInnerHTML` únicamente bajo supervisión estricta de editores internos autenticados.

---

## 🚀 7. Despliegue en Producción

### Frontend (Recomendado: Vercel / AWS Amplify)
Next.js está altamente optimizado para Vercel. Asegurarse de compilar el proyecto ejecutando `npm run build` y configurar las variables de entorno de producción.

### Backend (Recomendado: Render, Heroku o AWS EC2/ECS)
El código TypeScript de Node debe transpirarse o correr usando herramientas nativas. Una instancia t2.micro alojada en AWS o un Droplet en DigitalOcean funcionarán perfectamente. 

### Base de Datos
Asegúrese de usar TLS/SSL para conexiones a la base de datos externa tipo Amazon RDS o PlanetScale para encriptación de datos en tránsito.

---

## 📈 8. Buenas Prácticas Implementadas

*   **Single Source of Truth**: Filtrado dinámico client-side (búsqueda y categorías del blog) procesado usando `useMemo()`, ahorrando peticiones costosas a la API y mejorando el TTI (Time to Interactive) del usuario final.
*   **Diseño SaaS Premium**: Transiciones suaves estandarizadas (`duration-300 ease-out`), gradientes controlados e interfaces minimalistas (Glassmorphism) aplicadas en todos los componentes y listados usando Tailwind CSS.
*   **Lazy Loading**: Las imágenes y componentes interactivos cargan de manera asíncrona optimizando el "Above the Fold" de Google Lighthouse.

---

## 🧪 9. Posibles Mejoras Futuras (Roadmap)

1.  **Caché Avanzado (Redis)**: Implementar una base de datos clave-valor para cachear respuestas GET estáticas en el backend y aliviar a MariaDB.
2.  **SEO Programático Avanzado**: Mejorar el sitemap.xml automático de Next.js y extender Metadata Open Graph (OG) genérica para todo previsualizador (WhatsApp, LinkedIn, X).
3.  **Roles y Permisos**: Escalar la administración de *Admin* estándar a jerarquías (SuperAdmin, Editor, Autor).
4.  **Tests Automatizados**: Integrar Jest / React Testing Library para componentes críticos y Supertest para integración del API.
5.  **Analytics Customizados**: Dashboard interno con estadísticas de visitas a artículos usando tracking sin cookies de la propia plataforma.

---

<p align="center">
  <b>&copy; 2026 D-Software. Construyendo el futuro en código.</b>
</p>
