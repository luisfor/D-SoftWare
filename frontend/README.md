# 🚀 D-Software - Soluciones Digitales de Alto Impacto

Plataforma corporativa moderna diseñada para transformar la presencia digital de empresas mediante arquitecturas escalables, seguras y de alto rendimiento.

## ✨ Características Principales

### 🌐 Experiencia de Usuario (UX/UI)
- **Diseño Premium**: Interfaz moderna con paleta de colores corporativa (Midnight Blue & Cyan).
- **Animaciones Fluidas**: Integración de `Framer Motion` para transiciones suaves y `React CountUp` para métricas dinámicas.
- **Carruseles Interactivos**: Implementación de `Swiper.js` para la sección de Casos de Éxito y Testimonios, con soporte touch y responsive.

### 💼 Funcionalidades de Negocio
- **Integración con WhatsApp**: Botones de llamada a la acción (CTA) conectados directamente a la API de WhatsApp con mensajes contextuales personalizados por servicio y proyecto.
- **Portafolio Dinámico**: Sección de Casos de Éxito con 6 proyectos destacados (Migraciones Cloud, Desarrollo Web, Infraestructura), presentados en un slider adaptable.
- **Navegación Inteligente**: Barra de navegación con detección de sección activa y scroll suave.

## 🛠️ Stack Tecnológico

- **Frontend**: [Next.js 16](https://nextjs.org/) (App Router)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Componentes**: React Icons, Swiper, Framer Motion
- **Base de Datos**: MariaDB con Sequelize ORM
- **Validación**: Zod

## 🔒 Seguridad Implementada

### 1. Validación Estricta (Zod)
Todos los formularios y entradas de datos son validados con esquemas estrictos de **Zod** (`src/lib/validations.ts`) para garantizar la integridad de los datos y prevenir inyecciones.

### 2. Middleware de Seguridad
Cabeceras HTTP configuradas en `middleware.ts` para protección robusta:
- `X-XSS-Protection`: Anti-Cross-Site Scripting.
- `X-Frame-Options`: Prevención de Clickjacking.
- `X-Content-Type-Options`: Bloqueo de MIME-sniffing.
- `Referrer-Policy`: Control de privacidad en referencias.

### 3. Sanitización & ORM
Uso de **Sequelize** para consultas parametrizadas, eliminando riesgos de Inyección SQL, y sanitización automática de React contra XSS.

## 🚀 Instalación y Despliegue

1.  **Clonar el repositorio**:
    ```bash
    git clone https://github.com/tu-usuario/d-software.git
    ```

2.  **Instalar dependencias**:
    ```bash
    npm install
    ```

### 4. Configuración de Base de Datos

1.  **Copiar configuración**:
    ```bash
    cp .env.example .env.local
    ```
2.  **Configurar credenciales**: Edita `.env.local` con tus datos.
3.  **Inicializar Base de Datos** (Creación automática de DB y Usuario):
    ```bash
    node --env-file=.env.local scripts/db-setup.js
    ```
4.  **Sincronizar Modelos** (Opcional, para actualizar tablas):
    ```bash
    npm run db:sync
    ```
5.  **Ejecutar en desarrollo**:
    ```bash
    npm run dev
    ```

6.  **Construir para producción**:
    ```bash
    npm run build
    npm start
    ```

---
© 2024 D-Software. Todos los derechos reservados.
