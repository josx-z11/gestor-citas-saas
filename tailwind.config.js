// Exportamos la configuración para que Next.js y Vercel sepan cómo compilar los estilos
/** @type {import('tailwindcss').Config} */
module.exports = {
  // 'content' le dice a Tailwind qué archivos debe revisar para buscar clases de diseño
  // Si no ponemos estas rutas, el diseño saldrá sin colores ni estilos
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  
  // 'theme' nos permite personalizar colores, fuentes o tamaños si queremos
  theme: {
    // 'extend' agrega nuestras personalizaciones sin borrar las que ya trae Tailwind por defecto
    extend: {
      colors: {
        // Creamos un color corporativo personalizado llamado 'marca'
        marca: {
          claro: "#3b82f6",   // Azul brillante para botones al pasar el mouse
          principal: "#2563eb", // Azul profesional para acciones principales
          oscuro: "#1d4ed8",  // Azul profundo para bordes o énfasis
        }
      }
    },
  },

  // 'plugins' sirve para añadir herramientas extra a Tailwind (por ahora vacío)
  plugins: [],
};
