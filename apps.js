/* PANEL DE CASA MARÍA MADRE – lista de apps.
   Una línea por app. Para añadir o quitar una app basta con cambiar su línea.
   estado: 'activa' (se abre) o 'proximamente' (se ve en gris y no se abre).
   Al cambiar algo, sube VERSION (por ejemplo 1.0.0 → 1.0.1). */
window.PANEL = {
  VERSION: '1.0.0',
  ENTORNO: 'real',               // 'pruebas' o 'real'
  APPS: [
    { id: 'reservas', nombre: 'Gestión de reservas', url: '/reservas/', icono: 'icons/apps/reservas.png', texto: 'Ocupación, presupuestos y contratos', estado: 'activa' },
    { id: 'menus',    nombre: 'Menús',               url: '/menus/',    icono: 'icons/apps/menus.png',    texto: 'Platos, alergias, carteles y compra', estado: 'activa' },
    { id: 'tareas',   nombre: 'Tareas',              url: '/tareas/',   icono: 'icons/apps/tareas.png',   texto: 'Mantenimiento y proveedores',         estado: 'activa' },
    { id: 'fichaje',  nombre: 'Fichaje',             url: '',           icono: '',                        texto: 'Entradas y salidas del personal',     estado: 'proximamente' }
  ]
};
