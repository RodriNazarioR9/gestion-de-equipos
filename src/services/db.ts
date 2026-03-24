import { openDB, type DBSchema } from 'idb'

interface Jugador {
  id: number
  nombre: string
  apellidos: string
  direccion: string
  fechaNacimiento: string // ISO date string
  dni: string
}

interface Equipo {
  id: number
  nombre: string
  deporteId: number
  categoriaId: number
  jugadores: number[] // Array of player IDs
}

interface Deporte {
  id: number
  nombre: string
}

interface Categoria {
  id: number
  nombre: string
  deporteId: number
}

// Define la estructura de la base de datos
interface MiBD extends DBSchema {
  jugadores: {
    key: number
    value: Jugador
    indexes: { dni: string }
  }
  equipos: {
    key: number
    value: Equipo
    indexes: { deporteId: number }
  }
  deportes: {
    key: number
    value: Deporte
  }
  categorias: {
    key: number
    value: Categoria
    indexes: { deporteId: number }
  }
}

// Abre la base de datos
async function abrirBD() {
  const db = await openDB<MiBD>('gestor-equipos-db', 3, {
    upgrade(db, oldVersion) {
      if (oldVersion < 2) {
        if (db.objectStoreNames.contains('equipos')) {
          db.deleteObjectStore('equipos')
        }
      }
      if (oldVersion < 3) {
        if (!db.objectStoreNames.contains('jugadores')) {
          const almacenJugadores = db.createObjectStore('jugadores', {
            keyPath: 'id',
            autoIncrement: true
          })
          almacenJugadores.createIndex('dni', 'dni', { unique: true })
        }
        if (!db.objectStoreNames.contains('equipos')) {
          const almacenEquipos = db.createObjectStore('equipos', {
            keyPath: 'id',
            autoIncrement: true
          })
          almacenEquipos.createIndex('deporteId', 'deporteId')
        }
        if (!db.objectStoreNames.contains('deportes')) {
          db.createObjectStore('deportes', {
            keyPath: 'id',
            autoIncrement: true
          })
        }
        if (!db.objectStoreNames.contains('categorias')) {
          const almacenCategorias = db.createObjectStore('categorias', {
            keyPath: 'id',
            autoIncrement: true
          })
          almacenCategorias.createIndex('deporteId', 'deporteId')
        }
      }
    }
  })
  return db
}

// Operaciones CRUD

// Deportes
export async function obtenerDeportes() {
  const db = await abrirBD()
  return db.getAll('deportes')
}

export async function agregarDeporte(deporte: Omit<Deporte, 'id'>) {
  const db = await abrirBD()
  return db.add('deportes', deporte as Deporte)
}

export async function actualizarDeporte(deporte: Deporte) {
  const db = await abrirBD()
  return db.put('deportes', deporte)
}

export async function borrarDeporte(id: number) {
  const db = await abrirBD()
  return db.delete('deportes', id)
}

// Categorias
export async function obtenerCategorias(deporteId?: number) {
  const db = await abrirBD()
  if (deporteId) {
    return db.getAllFromIndex('categorias', 'deporteId', deporteId)
  }
  return db.getAll('categorias')
}

export async function agregarCategoria(categoria: Omit<Categoria, 'id'>) {
  const db = await abrirBD()
  return db.add('categorias', categoria as Categoria)
}

export async function actualizarCategoria(categoria: Categoria) {
  const db = await abrirBD()
  return db.put('categorias', categoria)
}

export async function borrarCategoria(id: number) {
  const db = await abrirBD()
  return db.delete('categorias', id)
}

// Jugadores
export async function obtenerJugadores() {
  const db = await abrirBD()
  return db.getAll('jugadores')
}

export async function agregarJugador(jugador: Omit<Jugador, 'id'>) {
  const db = await abrirBD()
  return db.add('jugadores', jugador as Jugador)
}

export async function actualizarJugador(jugador: Jugador) {
  const db = await abrirBD()
  return db.put('jugadores', jugador)
}

export async function borrarJugador(id: number) {
  const db = await abrirBD()
  return db.delete('jugadores', id)
}

// Equipos
export async function obtenerEquipos() {
  const db = await abrirBD()
  return db.getAll('equipos')
}

export async function agregarEquipo(equipo: Omit<Equipo, 'id'>) {
  const db = await abrirBD()
  return db.add('equipos', equipo as Equipo)
}

export async function actualizarEquipo(equipo: Equipo) {
  const db = await abrirBD()
  return db.put('equipos', equipo)
}

export async function borrarEquipo(id: number) {
  const db = await abrirBD()
  return db.delete('equipos', id)
}

export { abrirBD }
export type { Jugador, Equipo, Deporte, Categoria }

