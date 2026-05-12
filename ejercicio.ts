// ─────────────────────────────────────────────
// 1. Tipo de Unión
// ─────────────────────────────────────────────
type Identificador = string | number;

// ─────────────────────────────────────────────
// 2. Interfaz
// ─────────────────────────────────────────────
interface Usuario {
  id: Identificador;
  nombre: string;
  edad: number;
  fechaNacimiento?: string; // propiedad opcional
}

// ─────────────────────────────────────────────
// 3. Tupla
// ─────────────────────────────────────────────
function obtenerUbicacion(): [number, number] {
  return [15.5, -88.0]; // latitud, longitud (Honduras aprox.)
}

// ─────────────────────────────────────────────
// 4. Objeto que sigue la interfaz Usuario
// ─────────────────────────────────────────────
const usuario: Usuario = {
  id: "USR-001",          // Identificador como string
  nombre: "Ana García",
  edad: 28,
  fechaNacimiento: "1996-03-15",
};

console.log("=== Datos del usuario ===");
console.log(`ID             : ${usuario.id}`);
console.log(`Nombre         : ${usuario.nombre}`);
console.log(`Edad           : ${usuario.edad}`);
console.log(`Fecha nacimiento: ${usuario.fechaNacimiento ?? "No proporcionada"}`);

// ─────────────────────────────────────────────
// 5. Desestructuración de la tupla en una línea
// ─────────────────────────────────────────────
const [latitud, longitud] = obtenerUbicacion();

console.log("\n=== Ubicación ===");
console.log(`Latitud : ${latitud}`);
console.log(`Longitud: ${longitud}`);
