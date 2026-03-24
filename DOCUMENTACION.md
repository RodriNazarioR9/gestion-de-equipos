# Documentación del Proyecto: Gestor de Equipos

Este documento proporciona una visión general del proyecto "Gestor de Equipos", su estructura, las tecnologías utilizadas y cómo ponerlo en marcha.

## 1. Visión General

El "Gestor de Equipos" es una Aplicación Web Progresiva (PWA) diseñada para ayudar a los usuarios a crear y gestionar equipos. La aplicación permite el almacenamiento de datos localmente en el navegador, lo que significa que puede funcionar sin conexión a internet.

## 2. Estructura del Proyecto

La estructura del proyecto sigue la configuración estándar de un proyecto de Vue.js creado con Vite:

```
/
├── public/              # Archivos estáticos (íconos, manifest.json)
├── src/
│   ├── assets/          # Recursos como imágenes y estilos CSS
│   ├── components/      # Componentes de Vue reutilizables
│   ├── router/          # Configuración de las rutas de la aplicación
│   ├── services/        # Lógica de negocio y comunicación con APIs (en este caso, IndexedDB)
│   ├── stores/          # Módulos de Pinia para el manejo del estado
│   ├── views/           # Componentes de Vue que representan las páginas de la aplicación
│   ├── App.vue          # El componente raíz de la aplicación
│   └── main.ts          # El punto de entrada de la aplicación
├── index.html           # El archivo HTML principal
├── package.json         # Dependencias y scripts del proyecto
└── vite.config.ts       # Configuración de Vite (incluyendo la configuración de PWA)
```

## 3. Tecnologías Utilizadas

Este proyecto utiliza una combinación de tecnologías modernas para el desarrollo web:

* **Vue.js:** Un framework progresivo de JavaScript para construir interfaces de usuario interactivas. Es conocido por su facilidad de aprendizaje y su excelente rendimiento.
* **Vue Router:** La librería de enrutamiento oficial para Vue.js. Permite crear una Single-Page Application (SPA) con múltiples "páginas" o "vistas".
* **Pinia:** La librería de manejo de estado recomendada para aplicaciones de Vue.js. Se utiliza para gestionar datos que necesitan ser compartidos entre diferentes componentes.
* **Bootstrap:** Un popular framework de CSS para construir interfaces de usuario responsivas y atractivas con componentes pre-diseñados.
* **IndexedDB:** Una base de datos del lado del cliente (en el navegador) que permite almacenar grandes cantidades de datos estructurados. Para facilitar su uso, hemos añadido la librería `idb`.
* **Progressive Web App (PWA):** La aplicación está configurada para ser una PWA. Esto significa que se puede "instalar" en un dispositivo (móvil o de escritorio) y puede funcionar sin conexión a internet gracias a un Service Worker.

## 3.1 Justificación Tecnológica: Adopción de TypeScript

En la fase de planificación del proyecto, se evaluó el uso de JavaScript frente a **TypeScript** para el desarrollo de la interfaz de usuario con **Vue.js** y **Bootstrap**. Finalmente, se optó por TypeScript debido a las garantías de calidad y mantenibilidad que aporta al ciclo de vida del desarrollo de software.

### 3.1.1. Robustez mediante el Tipado Estático y Seguridad en Tiempo de Compilación

A diferencia de JavaScript, que es un lenguaje de tipado dinámico, TypeScript permite la definición explícita de tipos de datos. Esta característica es crítica en un entorno de desarrollo profesional por dos motivos:

* **Detección temprana de errores:** El transpilador de TypeScript identifica inconsistencias (como el paso de argumentos de tipo incorrecto o el acceso a propiedades inexistentes) antes de que el código llegue al navegador.
* **Contratos de datos:** Mediante el uso de `Interfaces` y `Types`, se establecen "contratos" claros sobre qué datos espera cada componente de Vue, reduciendo drásticamente los errores de ejecución de tipo `Uncaught TypeError: cannot read property of undefined`.

### 3.1.2. Integración Nativa con Vue 3 y Composition API

Dado que el núcleo de **Vue 3** fue reescrito íntegramente en TypeScript, la sinergia con el framework es total. El uso de la **Composition API** se beneficia de la inferencia de tipos automática, lo que permite:

* Tipado preciso de las `refs` y estados reactivos.
* Validación estricta de las *Props* y los eventos emitidos (*Emits*), asegurando que la comunicación entre componentes sea predecible y documentada a nivel de código.

### 3.1.3. Productividad y Mantenimiento del Sistema de Diseño (Bootstrap)

La integración con el framework de estilos **Bootstrap** se ve potenciada por las capacidades de autocompletado inteligente (*IntelliSense*) del IDE. Al definir componentes de UI que utilizan clases o variantes de Bootstrap, TypeScript proporciona sugerencias en tiempo real, lo que acelera el desarrollo y minimiza la necesidad de consultar la documentación externa de forma recurrente.

### 3.1.4. Escalabilidad y Refactorización Segura

En un proyecto de fin de grado, donde la estructura puede evolucionar conforme se añaden funcionalidades, la capacidad de **refactorización** es vital. TypeScript permite realizar cambios estructurales en la lógica de negocio o en los modelos de datos con la seguridad de que el compilador señalará todos los puntos del proyecto que requieren actualización, garantizando la integridad referencial de toda la aplicación.

## 3.2. Justificación del Control de Versiones: Git

Para la gestión del código fuente y el control de cambios a lo largo del ciclo de vida del desarrollo, se ha seleccionado **Git** como sistema de control de versiones distribuido. Su implementación es fundamental por los siguientes motivos técnicos:

### 3.2.1. Trazabilidad y Reversibilidad del Código

Git permite mantener un historial detallado de cada modificación realizada en el proyecto. Mediante el uso de *commits* atómicos y descriptivos, es posible:

* **Auditar cambios:** Identificar qué línea de código se modificó, en qué momento y con qué propósito.
* **Puntos de restauración:** En caso de que una nueva funcionalidad introduzca errores críticos o "regresiones", Git permite revertir el proyecto a un estado estable anterior de forma inmediata, garantizando la integridad del trabajo realizado.

### 3.2.2. Gestión de Ramas (Branching) y Desarrollo Seguro

La arquitectura de ramas de Git ha permitido separar el desarrollo de nuevas funcionalidades (*features*) de la versión estable del proyecto:

* **Rama Principal (Main):** Contiene el código depurado, testeado y listo para la entrega final.
* **Ramas de Funcionalidad:** Han permitido experimentar con nuevos componentes de Vue o integraciones de Bootstrap sin riesgo de corromper la base de código principal. Una vez validadas, estas ramas se integran mediante procesos de *merge*.

### 3.2.3. Seguridad Distribuida y Disciplina Profesional

Al ser un sistema distribuido, cada copia local del repositorio actúa como un respaldo completo del proyecto. Además, la integración con plataformas en la nube (GitHub/GitLab) asegura la disponibilidad del progreso del TFG ante cualquier fallo de hardware local.

Asimismo, el uso de Git fomenta una metodología de trabajo rigurosa y profesional, alineada con las exigencias del sector IT, donde el control de versiones es un estándar obligatorio para garantizar la calidad del software.

## 4. Cómo Poner en Marcha el Proyecto

Para trabajar con este proyecto en tu entorno local, sigue estos pasos:

### 4.1 Guía de Instalación: Node.js y npm

**Node.js** es un entorno de ejecución para JavaScript construido con el motor V8 de Chrome, y **npm** (Node Package Manager) es su gestor de paquetes oficial que se instala automáticamente junto a él.

---

#### 🪟 Windows

La forma más sencilla es utilizar el instalador oficial `.msi`.

1. Ve a la [página oficial de descargas de Node.js](https://nodejs.org/en/download/).
2. Descarga el instalador de **Windows (.msi)** (se recomienda la versión **LTS** por su estabilidad).
3. Ejecuta el archivo y sigue los pasos del asistente.
4. **Importante:** Asegúrate de marcar la casilla que dice *"Automatically install the necessary tools"* si planeas compilar módulos nativos de C++.

---

### 🍎 macOS

Tienes dos opciones principales:

### Opción A: Instalador oficial (Recomendado para principiantes)

1. Visita la [sección de descargas](https://nodejs.org/en/download/) y elige **macOS Installer (.pkg)**.
2. Ejecuta el paquete y sigue las instrucciones.

### Opción B: Homebrew (Recomendado para desarrolladores)

Si usas [Homebrew](https://brew.sh/), abre tu terminal y ejecuta:

```bash
brew install node
```

### 4.2 Como ejecutar el proyecto

1. **Clona el repositorio:**

    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd <NOMBRE_DEL_PROYECTO>
    ```

2. **Instala las dependencias:**
    Asegúrate de tener Node.js instalado. Luego, ejecuta el siguiente comando en la raíz del proyecto:

    ```bash
    npm install
    ```

3. **Inicia el servidor de desarrollo:**
    Este comando compilará el proyecto y lo servirá en una dirección local (normalmente `http://localhost:5173`). El servidor se recargará automáticamente cada vez que hagas un cambio en el código.

    ```bash
    npm run dev
    ```

## 5. Modelo de Datos

La aplicación utiliza IndexedDB para almacenar los datos en el navegador. El modelo de datos se define en `src/services/db.ts` y consta de las siguientes "tablas" (Object Stores):

### 5.1. `deportes`

Almacena los diferentes deportes que se pueden gestionar.

* `id`: `Number` (autoincremental, clave primaria)
* `nombre`: `String` - El nombre del deporte (ej: "Fútbol", "Baloncesto").

### 5.2. `categorias`

Almacena las categorías para cada deporte.

* `id`: `Number` (autoincremental, clave primaria)
* `nombre`: `String` - El nombre de la categoría (ej: "Infantil", "Senior").
* `deporteId`: `Number` - Referencia al `id` del deporte al que pertenece.

### 5.3. `jugadores`

Almacena la información de cada jugador.

* `id`: `Number` (autoincremental, clave primaria)
* `nombre`: `String` - Nombre del jugador.
* `apellidos`: `String` - Apellidos del jugador.
* `direccion`: `String` - Dirección postal.
* `fechaNacimiento`: `String` - Fecha de nacimiento en formato ISO.
* `dni`: `String` - Documento Nacional de Identidad (debe ser único).

### 5.4. `equipos`

Almacena los equipos, vinculando deportes, categorías y jugadores.

* `id`: `Number` (autoincremental, clave primaria)
* `nombre`: `String` - Nombre del equipo.
* `deporteId`: `Number` - Referencia al `id` del deporte.
* `categoriaId`: `Number` - Referencia al `id` de la categoría.
* `jugadores`: `Array<Number>` - Un array con los `id` de los jugadores que pertenecen al equipo.

![](assets/images/mermaid-diagram-2026-03-24-174542.png)

## 6. Arquitectura y Lógica de las Vistas del Frontend

```typescript
<template>
  <div class="container mt-4">
    <h1>Gestión de Categorías</h1>
    <div class="mb-3">
      <button class="btn btn-primary" @click="mostrarFormulario = true">
        Añadir Categoría
      </button>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Deporte</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="categoria in categorias" :key="categoria.id">
          <td>{{ categoria.id }}</td>
          <td>{{ categoria.nombre }}</td>
          <td>{{ obtenerNombreDeporte(categoria.deporteId) }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="editarCategoria(categoria)">Editar</button>
            <button class="btn btn-sm btn-danger" @click="confirmarBorrado(categoria.id)">Borrar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal para el formulario -->
    <div v-if="mostrarFormulario" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ modoEdicion ? 'Editar Categoría' : 'Añadir Categoría' }}</h5>
            <button type="button" class="btn-close" @click="cerrarFormulario"></button>
          </div>
          <div class="modal-body">
            <FormularioCategoria :categoria="categoriaSeleccionada" :deportes="deportes" @guardar="guardarCategoria" />
          </div>
        </div>
      </div>
    </div>
    <div v-if="mostrarFormulario" class="modal-backdrop fade show"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { obtenerCategorias, agregarCategoria, actualizarCategoria, borrarCategoria, obtenerDeportes } from '@/services/db'
import type { Categoria, Deporte } from '@/services/db'
import FormularioCategoria from '@/components/FormularioCategoria.vue'

const categorias = ref<Categoria[]>([])
const deportes = ref<Deporte[]>([])
const mostrarFormulario = ref(false)
const modoEdicion = ref(false)
const categoriaSeleccionada = ref<Categoria | undefined>(undefined)

onMounted(async () => {
  await cargarDatos()
})

async function cargarDatos() {
  [categorias.value, deportes.value] = await Promise.all([obtenerCategorias(), obtenerDeportes()])
}

function obtenerNombreDeporte(deporteId: number): string {
  const deporte = deportes.value.find(d => d.id === deporteId)
  return deporte ? deporte.nombre : 'Desconocido'
}

function editarCategoria(categoria: Categoria) {
  modoEdicion.value = true
  categoriaSeleccionada.value = { ...categoria }
  mostrarFormulario.value = true
}

function cerrarFormulario() {
  mostrarFormulario.value = false
  modoEdicion.value = false
  categoriaSeleccionada.value = undefined
}

async function guardarCategoria(categoria: Categoria | Omit<Categoria, 'id'>) {
  if (import.meta.env.DEV) {
    console.log('El manejador "guardarCategoria" ha sido llamado.')
  }
  try {
    // Convert reactive proxy to a plain JavaScript object before storing
    const plainCategoria = { ...categoria }

    if ('id' in plainCategoria && plainCategoria.id) {
      await actualizarCategoria(plainCategoria as Categoria)
    } else {
      await agregarCategoria(plainCategoria)
    }

    if (import.meta.env.DEV) {
      console.log('¡Categoría guardada en la BD con éxito!')
    }
    await cargarDatos()
    if (import.meta.env.DEV) {
      console.log('Datos de categorías recargados en la vista.')
    }
    cerrarFormulario()
  } catch (error) {
    console.error('Error al guardar categoría:', error)
    alert(`Se ha producido un error al guardar la categoría: ${error}`)
  }
}

async function confirmarBorrado(id: number) {
  if (window.confirm('¿Estás seguro de que quieres borrar esta categoría?')) {
    await borrarCategoria(id)
    await cargarDatos()
  }
}
</script>```

El sistema se compone de cinco vistas principales, diseñadas bajo una arquitectura modular y reactiva utilizando Vue 3 y el patrón de Composition API. Todas las vistas siguen una estructura homogénea para garantizar la mantenibilidad y escalabilidad del proyecto.

### 6.1. Patrón de Gestión de Estado y Reactividad

Cada vista funciona como un contenedor de estado (Smart Component), gestionando el ciclo de vida de los datos mediante el uso de la directiva \<script setup\>. Los pilares de esta arquitectura son:

Estado Reactivo (ref): Se utilizan referencias reactivas para almacenar las colecciones de datos (ej. equipos, jugadores) obtenidas de la base de datos. Esto permite que cualquier cambio en los datos se refleje de forma instantánea en la interfaz (DOM) sin intervención manual del desarrollador.

Ciclo de Vida (onMounted): El acceso a los datos se centraliza en el hook de montaje. Se emplea el método Promise.all para realizar peticiones asíncronas concurrentes a la capa de servicios, optimizando el tiempo de carga inicial de la vista.

### 6.2. Componentización y Comunicación

Para evitar la duplicidad de código y fomentar el encapsulamiento, las vistas delegan la lógica de entrada de datos en componentes auxiliares (Formularios). La comunicación entre la Vista (Padre) y el Formulario (Hijo) se realiza mediante:

Props (Unidirectional Data Flow): La vista principal inyecta los datos necesarios y el estado del objeto a editar hacia el componente hijo.

Events (Emits): El componente hijo notifica a la vista principal cuando una acción (como guardar o cancelar) ha ocurrido, delegando la lógica de persistencia en la base de datos a la vista padre.

### 6.3. Flujo de Operaciones CRUD

Todas las vistas del proyecto implementan un flujo de trabajo estándar para la gestión de entidades:

| Fase | Descripción técnica |
|------|---------------------|
|Lectura| Carga asíncrona desde servicios externos y renderizado mediante la directiva v-for.|
|Creación / Edición| Uso de un único componente de formulario que alterna su lógica mediante un estado booleano (modoEdicion).|
|Persistencia| Procesamiento de objetos mediante el operador spread (...) para limpiar la reactividad de Vue antes de su envío a la capa de servicios/API.|
|Eliminación| Implementación de diálogos de confirmación antes de la ejecución de métodos asíncronos de borrado.|

## 7. Historial de Errores y Soluciones

Durante el desarrollo, nos encontramos con algunos problemas clave que vale la pena documentar para futuras referencias.

### 7.1. Error: `DataCloneError` al Guardar en la Base de Datos

* **Síntoma:** Al intentar añadir un nuevo registro (deporte, categoría, etc.), la operación fallaba con un error en la consola: `DataCloneError: Failed to execute 'add' on 'IDBObjectStore': #<Object> could not be cloned.`
* **Causa:** El error se producía porque estábamos intentando guardar directamente en IndexedDB un objeto reactivo de Vue (un `Proxy` creado por la función `ref`). IndexedDB utiliza un algoritmo de "clonación estructurada" para guardar copias de los objetos, y no es capaz de clonar los `Proxy`s de Vue.
* **Solución:** La solución consistió en crear una copia plana (un objeto JavaScript simple) del objeto reactivo justo antes de pasarlo a las funciones de la base de datos. Esto se logró de forma sencilla usando el operador de propagación (`spread operator`).

    **Ejemplo de la corrección en `DeportesView.vue`:**

    ```typescript
    // ...
    async function guardarDeporte(deporte) {
      try {
        // Se crea una copia plana para evitar el DataCloneError
        const plainDeporte = { ...deporte };

        if (plainDeporte.id) {
          await actualizarDeporte(plainDeporte);
        } else {
          await agregarDeporte(plainDeporte);
        }
        // ...
      } catch (error) {
        // ...
      }
    }
    ```

    Esta misma solución se aplicó a todas las funciones de guardado de la aplicación.

#### ¿Qué es un "Proxy" de Vue?

Cuando usamos `ref()` o `reactive()` para crear datos reactivos en Vue, Vue no nos devuelve el objeto JavaScript original. En su lugar, lo envuelve en un **Proxy**. Un `Proxy` es un objeto especial de JavaScript que se interpone entre nuestro código y el objeto real.

* **¿Para qué sirve?** Vue usa este `Proxy` para "observar" cuándo accedemos o modificamos una propiedad del objeto (por ejemplo, `miObjeto.nombre = 'nuevo valor'`). Al detectar este cambio, Vue sabe que tiene que actualizar la interfaz de usuario (el DOM) en los sitios donde se esté usando ese dato. Esta es la magia de la reactividad de Vue.

* **El Problema:** Este `Proxy` es un objeto interno de Vue con funcionalidades adicionales, y no un objeto de datos simple. Por eso, sistemas externos como IndexedDB, que esperan objetos planos para poder copiarlos y almacenarlos, no lo entienden y lanzan el `DataCloneError`. La solución es "desenvolver" el objeto del `Proxy` para obtener el objeto plano original antes de guardarlo, lo cual logramos con `{ ...objetoProxy }`.
