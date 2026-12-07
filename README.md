# BrandonLCC | Portafolio Web

Portafolio web personal desarrollado para presentar mis proyectos, habilidades y experiencia en el área del desarrollo de software.

El proyecto se encuentra actualmente **en desarrollo**, con un enfoque visual minimalista, priorizando la claridad, la consistencia y una experiencia de navegación sencilla.

**Demo:** [brandonlcc-portfolio.vercel.app](https://brandonlcc-portfolio.vercel.app/)

---

## Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| [React](https://react.dev/) | Desarrollo de interfaces mediante componentes. |
| [Vite](https://vite.dev/) | Entorno de desarrollo y herramienta de compilación. |
| [Tailwind CSS](https://tailwindcss.com/) | Estilización de la interfaz. |
| [DaisyUI](https://daisyui.com/) | Componentes y utilidades para la interfaz. |

## Dependencias adicionales

- **Lucide React:** biblioteca principal de iconos de interfaz (línea, consistentes y tree-shakeable).
- **React Icons:** iconos oficiales de marca para redes sociales (GitHub, LinkedIn).
- **Vercel Analytics:** herramienta para recopilar métricas de uso del sitio.
- **Oxlint:** herramienta de análisis estático para mantener la calidad del código.

## Despliegue

El proyecto se encuentra desplegado mediante [Vercel](https://vercel.com/).

[Visitar portafolio](https://brandonlcc-portfolio.vercel.app/)

---

## Instalación y ejecución

### Requisitos

- Node.js
- npm
- Git

### 1. Clonar el repositorio

```bash
git clone https://github.com/BrandonLCC/brandonlcc_portfolio.git
```

### 2. Acceder al proyecto

```bash
cd brandonlcc_portfolio
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

Vite proporcionará una dirección local para acceder al proyecto. Normalmente:

```text
http://localhost:5173/
```

### Otros comandos

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el entorno de desarrollo. |
| `npm run build` | Genera la versión de producción. |
| `npm run preview` | Permite previsualizar la compilación. |
| `npm run lint` | Ejecuta el análisis estático del código. |

---

## Desafíos de desarrollo

### 1. Escalabilidad y organización del diseño

Uno de los desafíos fue evitar que los estilos dependieran de un único archivo CSS global.

Para mejorar el mantenimiento, se optó por organizar los estilos en archivos asociados a los componentes, facilitando su modificación y reduciendo el acoplamiento entre distintas partes de la interfaz.

### 2. Consistencia visual

Se estableció una línea visual minimalista, buscando mantener una identidad gráfica coherente durante el desarrollo.

Principales criterios:

- Mantener consistencia en márgenes, padding, bordes y espacios.
- Utilizar una paleta de colores equilibrada.
- Evitar el uso excesivo de sombras y gradientes.
- Priorizar la legibilidad y jerarquía visual.
- Mantener una apariencia uniforme entre los componentes.

### 3. Mantenibilidad del código

Se busca mantener una estructura organizada y reutilizable, facilitando la incorporación de nuevos componentes y funcionalidades sin afectar innecesariamente las secciones existentes.

---

## Notas de Git

Documentación sobre la diferencia entre `main` (rama local) y `origin/main` (referencia de la rama remota), las causas de su divergencia en este repositorio y las recomendaciones para evitar este tipo de situaciones.

- [Guía: main vs origin/main](docs/git-origin-main-vs-main.md)

---

## Estado del proyecto

<code>En desarrollo</code>

El portafolio continúa evolucionando mediante mejoras en el diseño, organización del código y desarrollo de nuevas funcionalidades.