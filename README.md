# MarketLens

## Descripción del proyecto

MarketLens es una aplicación web desarrollada para la práctica EndTerm de la asignatura Desarrollo Web en Entorno Cliente (M06/0612).

La aplicación está dirigida a usuarios que necesitan consultar y gestionar un catálogo de productos mediante una interfaz sencilla e interactiva.

## Funcionalidades

- Consulta de productos mediante la API DummyJSON.
- Carga inicial mediante Server Components e ISR.
- Filtrado por categoría y rango de precios.
- Búsqueda de productos por nombre.
- Visualización del detalle de cada producto.
- Inicio y cierre de sesión.
- Edición y eliminación de productos para usuarios autenticados.
- Diseño responsive.

## Tecnologías utilizadas

- Next.js 16.5.1
- React 19.3.1
- TypeScript
- CSS
- API REST DummyJSON
- Git y GitHub
- ESLint

## Requisitos

Entorno utilizado durante el desarrollo:

- Node.js 24.22.0
- npm 12.2.0

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/benildda/M06-EndTerm-MarketLens.git
cd M06-EndTerm-MarketLens
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Configurar las variables de entorno

Crear el archivo `.env.local` a partir de `.env.example`.

```bash
cp .env.example .env.local
```

El archivo debe contener:

```env
NEXT_PUBLIC_API_URL=https://dummyjson.com
```

### 4. Iniciar la aplicación

```bash
npm run dev
```

Acceder desde el navegador a `http://localhost:3000`.

## Credenciales de prueba

Para comprobar las funcionalidades de autenticación se puede utilizar el siguiente usuario de DummyJSON:

- Usuario: `emilys`
- Contraseña: `emilyspass`

## Arquitectura

La aplicación combina Server Components y Client Components.

Para gestionar los estados, las consultas, el contexto de autenticación y la optimización de los cálculos se han utilizado los siguientes hooks de React:

- useState
- useEffect
- useMemo
- useContext
- useReducer

Las modificaciones y eliminaciones realizadas mediante DummyJSON son simuladas. Los cambios se mantienen en el contexto de la aplicación durante su ejecución.

## Comprobación del código

```bash
npm run lint
npm run build
```

## Vídeo demostrativo

[Ver vídeo demostrativo de MarketLens](https://drive.google.com/file/d/10eaFhSz-ISqQpTGgaBfKonvJLmX-4Nq0/view?usp=drive_link)

## Uso de IA

Durante el desarrollo de esta práctica he utilizado ChatGPT como herramienta de apoyo para el aprendizaje, la comprensión de conceptos, la implementación de funcionalidades, la resolución de errores, los comentarios del código y la mejora de los estilos.

También he utilizado esta herramienta como apoyo para la redacción del README, la preparación del guion técnico y el montaje del vídeo demostrativo.

He revisado, probado y adaptado el código durante el desarrollo de la aplicación, trabajando de forma progresiva para comprender el funcionamiento de los componentes, los hooks de React, las peticiones a la API y la gestión de la autenticación.

## Autora

M.V.G

DAW — La Salle

Curso 2026-2027