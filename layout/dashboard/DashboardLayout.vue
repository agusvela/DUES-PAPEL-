<template>
  <div class="pro-layout wrapper" :class="{ 'nav-open': $sidebar.showSidebar }">
    <side-bar>
      <template slot="links">
        <sidebar-link
          v-for="link in sidebarLinks"
          :key="link.path"
          :to="link.path"
          :name="link.name"
          :icon="link.icon"
        />
      </template>
      <mobile-menu>
        <li class="nav-item" v-for="link in sidebarLinks" :key="link.path">
          <router-link class="nav-link" :to="link.path">
            <i :class="link.icon"></i>
            <p>{{ link.name }}</p>
          </router-link>
        </li>
      </mobile-menu>
    </side-bar>
    
    <div class="main-panel">
      <top-navbar></top-navbar>
      <dashboard-content @click.native="toggleSidebar" />
      <content-footer></content-footer>
    </div>
  </div>
</template>

<style lang="scss">
// --- ESTILOS MEJORADOS Y RESPONSIVOS ---

.pro-layout {
  // Mejora de tipografía general
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  // Transiciones suaves para el panel principal y el sidebar
  .main-panel, .sidebar {
    transition: all 0.33s cubic-bezier(0.685, 0.0473, 0.346, 1);
  }
  
  .main-panel {
    width: calc(100% - 260px);
  }
  
  // Sombra sutil en la barra de navegación superior para darle profundidad
  .top-navbar {
    box-shadow: 0 1px 15px rgba(0, 0, 0, 0.04), 0 1px 6px rgba(0, 0, 0, 0.04);
  }

  // Estilos mejorados para los enlaces del sidebar
  .sidebar {
    .nav li > a {
      transition: all 0.2s ease-in-out;
      border-left: 3px solid transparent; // Borde izquierdo invisible por defecto
    }
    
    // Efecto hover mejorado
    .nav li:hover > a {
      background-color: rgba(255, 255, 255, 0.05);
      color: #ffffff;
    }

    // --- ¡LA MAGIA DEL VÍNCULO ACTIVO! ---
    // Vue Router añade esta clase automáticamente al enlace de la página actual
    .nav li.active > a, 
    .nav .router-link-active {
      color: #ffffff;
      background-color: rgba(255, 255, 255, 0.1);
      border-left: 3px solid #3498db; // Borde azul que indica la página activa
    }
    
    // Aseguramos que el ícono y el texto se vean bien
    .nav .router-link-active i, .nav .router-link-active p {
      color: #ffffff !important; 
    }
  }

  // --- REGLAS PARA RESPONSIVIDAD ---
  @media (max-width: 991px) {
    .main-panel {
      width: 100%;
    }

    .sidebar {
      transform: translateX(-260px);
      box-shadow: 0 0 15px rgba(0, 0, 0, 0.2); // Sombra cuando está desplegado en móvil
    }

    &.nav-open {
      .main-panel {
        transform: translateX(260px);
      }
      .sidebar {
        transform: translateX(0);
      }
    }

    // Overlay oscuro para el fondo en móvil
    &::after {
      content: "";
      position: fixed;
      top: 0; right: 0; bottom: 0; left: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 1031; // Z-index alto para estar por encima de todo
      opacity: 0;
      transition: opacity 0.3s;
      pointer-events: none;
    }

    &.nav-open::after {
      opacity: 1;
      pointer-events: auto;
    }
  }
}
</style>

<script>
import TopNavbar from "./TopNavbar.vue";
import ContentFooter from "./ContentFooter.vue";
import DashboardContent from "./Content.vue";
import MobileMenu from "./MobileMenu";

export default {
  components: {
    TopNavbar,
    ContentFooter,
    DashboardContent,
    MobileMenu,
  },
  data() {
    return {
      sidebarLinks: [
        { path: "/inicio", name: "Inicio", icon: "ti-home" },
        { path: "/portafolio", name: "Portafolio", icon: "ti-briefcase" },
        { path: "/notificaciones", name: "Notificaciones", icon: "ti-bell" },
        { path: "/buscador", name: "Buscador", icon: "ti-search" },
        { path: "/plantillas", name: "Creador de plantillas", icon: "ti-files" },
        { path: "/archivo", name: "Archivo", icon: "ti-archive" },
        { path: "/cancelados", name: "Cancelados", icon: "ti-close" },
        { path: "/reportes", name: "Reportes", icon: "ti-bar-chart-alt" },
        { path: "/organizacion", name: "Organización", icon: "ti-settings" },
        { path: "/perfil", name: "Perfil", icon: "ti-user" },
      ],
    };
  },
  methods: {
    toggleSidebar() {
      if (this.$sidebar.showSidebar) {
        this.$sidebar.displaySidebar(false);
      }
    },
  },
};
</script>