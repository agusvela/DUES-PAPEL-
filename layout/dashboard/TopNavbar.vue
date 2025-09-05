<template>
  <nav class="navbar navbar-expand-lg navbar-light">
    <div class="container-fluid">
      <button
        class="navbar-toggler navbar-burger"
        type="button"
        @click="toggleSidebar"
        :aria-expanded="$sidebar.showSidebar"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-bar"></span>
        <span class="navbar-toggler-bar"></span>
        <span class="navbar-toggler-bar"></span>
      </button>

      <a class="navbar-brand" href="#">{{ routeName }}</a>

      <div class="collapse navbar-collapse">
        <ul class="navbar-nav">
          <li class="nav-item">
            <a href="#" class="btn btn-crear-documento">
              <i class="ti-plus"></i> Crear documento
            </a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link">
              <i class="ti-briefcase"></i> Portafolio
            </a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link">
              <i class="ti-agenda"></i> Consultas
            </a>
          </li>
        </ul>

        <ul class="navbar-nav ml-auto">
          <drop-down
            class="nav-item"
            title="ES"
            title-classes="nav-link"
            icon="ti-world"
          >
            <a class="dropdown-item" href="#">Español</a>
            <a class="dropdown-item" href="#">English</a>
          </drop-down>

          <li class="nav-item">
            <a href="#" class="nav-link">
              <i class="ti-search"></i>
            </a>
          </li>
          
          <drop-down
            class="nav-item"
            title-classes="nav-link"
            icon="ti-user"
          >
            <a class="dropdown-item" href="#">Mi Perfil</a>
            <a class="dropdown-item" href="#">Configuración</a>
            <div class="divider"></div>
            <a class="dropdown-item" href="#">Cerrar Sesión</a>
          </drop-down>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  computed: {
    routeName() {
      // Mantenemos esta lógica para que el título cambie según la ruta
      const { name } = this.$route;
      return name ? this.capitalizeFirstLetter(name) : "";
    },
  },
  methods: {
    capitalizeFirstLetter(string) {
      if (!string) return "";
      return string.charAt(0).toUpperCase() + string.slice(1);
    },
    toggleSidebar() {
      this.$sidebar.displaySidebar(!this.$sidebar.showSidebar);
    },
  },
};
</script>

<style lang="scss" scoped>
/* Añadimos estilos personalizados para que se parezca más a la imagen */
.navbar .navbar-nav .nav-link {
  display: flex;
  align-items: center;
  gap: 6px; /* Espacio entre el ícono y el texto */
  color: #555; /* Un color de texto más oscuro */
  font-weight: 500;
}

.navbar .navbar-nav .nav-link i {
  font-size: 1.2rem;
}

/* Estilo personalizado para el botón rojo */
.btn-crear-documento {
  background-color: #e57373; /* Un color rojo coral */
  color: white;
  border-radius: 5px;
  padding: 8px 15px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: bold;
  margin: 0 1rem; /* Espacio alrededor del botón */
  transition: background-color 0.2s;
}

.btn-crear-documento:hover {
  background-color: #ef5350;
  color: white;
  text-decoration: none;
}

/* Ajustes para los íconos de la derecha */
.navbar-nav.ml-auto .nav-link i {
  font-size: 1.4rem; /* Íconos un poco más grandes */
}
</style>