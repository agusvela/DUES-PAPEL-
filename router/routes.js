import DashboardLayout from "@/layout/dashboard/DashboardLayout.vue";
// Vista General
import NotFound from "@/pages/NotFoundPage.vue";

// --- Páginas de tu Aplicación ---
// NOTA: Reutilizamos 'Dashboard' para nuestra nueva página de 'Inicio'.
// Las demás páginas deberás crearlas en tu carpeta /pages.
import Inicio from "@/pages/Dashboard.vue";
import Portafolio from "@/pages/Portafolio.vue";
import Notificaciones from "@/pages/Notifications.vue";
import Buscador from "@/pages/Buscador.vue";
import CreadorPlantillas from "@/pages/CreadorPlantillas.vue";
import Archivo from "@/pages/Archivo.vue";
import Cancelados from "@/pages/Cancelados.vue";
import Reportes from "@/pages/Reportes.vue";
import Organizacion from "@/pages/Organizacion.vue";
import Perfil from "@/pages/UserProfile.vue"; // Reutilizamos UserProfile para Perfil

const routes = [
  {
    path: "/",
    component: DashboardLayout,
    // Redirigimos a /inicio como la página principal
    redirect: "/inicio", 
    children: [
      {
        path: "inicio",
        name: "Inicio", // Este 'name' lo usa la TopNavbar para el título
        component: Inicio,
      },
      {
        path: "portafolio",
        name: "Portafolio",
        component: Portafolio,
      },
      {
        path: "notificaciones",
        name: "Notificaciones",
        component: Notificaciones,
      },
      {
        path: "buscador",
        name: "Buscador",
        component: Buscador,
      },
      {
        path: "plantillas",
        name: "Creador de plantillas",
        component: CreadorPlantillas,
      },
      {
        path: "archivo",
        name: "Archivo",
        component: Archivo,
      },
      {
        path: "cancelados",
        name: "Cancelados",
        component: Cancelados,
      },
      {
        path: "reportes",
        name: "Reportes",
        component: Reportes,
      },
      {
        path: "organizacion",
        name: "Organización",
        component: Organizacion,
      },
      {
        path: "perfil",
        name: "Perfil",
        component: Perfil,
      },
    ],
  },
  { path: "*", component: NotFound },
];

export default routes;