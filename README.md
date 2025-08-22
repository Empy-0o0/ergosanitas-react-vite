# ErgoSanitas - Plataforma Nutricional Deportiva

![ErgoSanitas Logo](https://img.shields.io/badge/ErgoSanitas-Nutrición%20Deportiva-blue?style=for-the-badge)

## 🏥 Descripción

ErgoSanitas es una plataforma web especializada en nutrición deportiva para atletas juveniles, basada en el modelo **ABCD de Evaluación del Estado Nutricional**. La aplicación permite a nutricionistas, médicos e instituciones deportivas realizar evaluaciones nutricionales completas y crear planes alimenticios personalizados.

## 🚀 Tecnologías Utilizadas

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Estilos**: Tailwind CSS
- **Navegación**: React Router DOM
- **Estado**: React Context API
- **Almacenamiento**: LocalStorage API
- **Fuentes**: Google Fonts (Inter, Montserrat)

## 📋 Características Principales

### 🔐 Sistema de Autenticación
- Login seguro con validación de credenciales
- Roles de usuario: Administrador, Nutricionista, Paciente, Institución
- Rutas protegidas por roles
- Gestión de sesiones

### 📊 Sistema ABCD de Evaluación Nutricional
- **A - Antropometría**: Mediciones corporales y composición física
- **B - Bioquímica**: Análisis de laboratorio y marcadores nutricionales
- **C - Clínica**: Evaluación de signos, síntomas y estado funcional
- **D - Dietética**: Análisis de consumo alimentario y hábitos nutricionales

### 🍎 Base de Datos Nutricional
- Más de 50 alimentos con información nutricional completa
- Categorías organizadas: cereales, proteínas, lácteos, frutas, verduras, etc.
- Información detallada: macronutrientes, micronutrientes, índice glucémico
- Funciones de búsqueda y filtrado

### 👥 Gestión de Pacientes
- Registro completo de atletas
- Historial de evaluaciones
- Seguimiento de progreso
- Alertas nutricionales

### 🍽️ Planes Alimenticios
- Creación de planes personalizados
- Seguimiento nutricional diario
- Análisis de ingesta
- Recordatorios de comidas

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/ergosanitas-react-vite.git
cd ergosanitas-react-vite
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

### Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## 🔑 Credenciales de Demostración

### Administrador
- **Email**: admin@ergosanitas.com
- **Contraseña**: admin123

### Nutricionista
- **Email**: nutricionista@ergosanitas.com
- **Contraseña**: nutri123

### Paciente
- **Email**: paciente@ergosanitas.com
- **Contraseña**: paciente123

## 📁 Estructura del Proyecto

```
ergosanitas-react-vite/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── AuthProvider.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       ├── Sidebar.tsx
│   │       ├── Footer.tsx
│   │       └── Layout.tsx
│   ├── pages/
│   │   ├── dashboards/
│   │   ├── evaluations/
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   └── ...
│   ├── lib/
│   │   ├── types.ts
│   │   ├── utils.ts
│   │   ├── calculations.ts
│   │   └── storage.ts
│   ├── data/
│   │   └── foodDatabase.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── globals.css
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎯 Funcionalidades por Rol

### 👨‍💼 Administrador
- Gestión completa del sistema
- Administración de usuarios
- Configuración global
- Reportes avanzados

### 👩‍⚕️ Nutricionista
- Evaluaciones ABCD completas
- Creación de planes alimenticios
- Seguimiento de pacientes
- Análisis nutricional

### 🏃‍♂️ Paciente/Atleta
- Visualización de su plan nutricional
- Registro de ingesta diaria
- Seguimiento de progreso
- Acceso a su historial

### 🏢 Institución
- Gestión de múltiples atletas
- Reportes institucionales
- Supervisión de programas
- Estadísticas grupales

## 🔬 Base Científica

El sistema está basado en:
- **Modelo ABCD** de evaluación nutricional
- Tablas nutricionales del **INCMNSZ**
- Base de datos **USDA**
- Guías nutricionales para deportistas
- Estándares internacionales de nutrición deportiva

## 🎨 Diseño y UX

- **Diseño responsive** para todos los dispositivos
- **Interfaz moderna** con Tailwind CSS
- **Navegación intuitiva** por roles
- **Accesibilidad** siguiendo estándares WCAG
- **Colores profesionales** en azul y verde

## 📈 Rendimiento

- **Vite** para desarrollo ultra-rápido
- **Hot Module Replacement** (HMR)
- **Tree shaking** automático
- **Lazy loading** de componentes
- **Optimización de bundle**

## 🔒 Seguridad

- Validación de entrada en frontend
- Sanitización de datos
- Rutas protegidas por roles
- Gestión segura de sesiones
- Almacenamiento local encriptado

## 🚀 Despliegue

### Vercel (Recomendado)
```bash
npm run build
# Subir la carpeta dist/ a Vercel
```

### Netlify
```bash
npm run build
# Subir la carpeta dist/ a Netlify
```

### Servidor Propio
```bash
npm run build
# Servir la carpeta dist/ con nginx o apache
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Equipo

- **Desarrollo**: Equipo ErgoSanitas
- **Diseño UX/UI**: Especialistas en salud digital
- **Consultoría Nutricional**: Nutricionistas deportivos certificados

## 📞 Contacto

- **Website**: [www.ergosanitas.com](https://www.ergosanitas.com)
- **Email**: info@ergosanitas.com
- **Teléfono**: +57 (1) 234-5678

## 🙏 Agradecimientos

- Instituto Nacional de Ciencias Médicas y Nutrición Salvador Zubirán (INCMNSZ)
- United States Department of Agriculture (USDA)
- Comunidad de desarrolladores React
- Equipo de Tailwind CSS

---

**ErgoSanitas** - Transformando la nutrición deportiva a través de la tecnología 🚀
