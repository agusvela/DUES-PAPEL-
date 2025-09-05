<template>
  <div class="archive-container">
    <div class="main-toolbar">
      <div class="toolbar-left">
        <button class="btn btn-primary">Crear carpeta</button>
      </div>
      <div class="toolbar-center">
        <nav class="breadcrumbs">
          <span v-for="(crumb, index) in breadcrumbs" :key="index">
            {{ crumb.name }}
          </span>
        </nav>
      </div>
      <div class="toolbar-right">
        <div class="pagination">
          <select>
            <option>15</option>
            <option>30</option>
            <option>50</option>
          </select>
          <button class="page-number active">1</button>
        </div>
      </div>
    </div>

    <div class="archive-body">
      <aside class="folders-sidebar">
        <button class="folder-btn" @click="toggleFavoritas">
          <span><i class="ti-folder"></i> Carpetas favoritas</span>
          <i class="ti-angle-down"></i>
        </button>
        <button class="folder-btn" @click="toggleCarpetas">
          <span><i class="ti-folder"></i> Carpetas</span>
          <i class="ti-angle-down"></i>
        </button>
      </aside>

      <main class="main-content">
        <div class="empty-state">
          <p>Esta carpeta está vacía.</p>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      // Define el camino actual de navegación
      breadcrumbs: [
        { name: 'Inicio', path: '/' }
      ],
      showFavoritas: false,
      showCarpetas: false,
    };
  },
  methods: {
    toggleFavoritas() {
      this.showFavoritas = !this.showFavoritas;
      console.log("Mostrando favoritas:", this.showFavoritas);
    },
    toggleCarpetas() {
      this.showCarpetas = !this.showCarpetas;
      console.log("Mostrando carpetas:", this.showCarpetas);
    }
  }
};
</script>

<style scoped>
.archive-container {
  padding: 2rem;
  background-color: #f0f2f5;
  font-family: sans-serif;
  min-height: 80vh;
}

/* Barra de Herramientas Superior */
.main-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.btn-primary {
  background-color: #34495e;
  color: white;
  border: none;
  padding: 0.7rem 1.5rem;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
}

.breadcrumbs {
  background-color: white;
  padding: 0.7rem 1.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 20px;
  font-weight: 500;
  color: #333;
}

.pagination {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.pagination select {
  padding: 0.5rem;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.pagination .page-number {
  background-color: #337ab7;
  color: white;
  border: none;
  font-weight: bold;
  border-radius: 5px;
  min-width: 35px;
  padding: 0.5rem 0.8rem;
}

/* Cuerpo Principal */
.archive-body {
  display: flex;
  gap: 2rem;
}

.folders-sidebar {
  flex: 0 0 250px; /* Ancho fijo de la barra lateral */
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.folder-btn {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  background-color: #e9ecef;
  border: 1px solid #ced4da;
  padding: 0.8rem 1rem;
  border-radius: 5px;
  text-align: left;
  font-size: 1rem;
  cursor: pointer;
  font-weight: 500;
}

.folder-btn span {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.main-content {
  flex-grow: 1; /* Ocupa el resto del espacio */
}

.empty-state {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 300px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  color: #888;
  font-weight: bold;
}
</style>