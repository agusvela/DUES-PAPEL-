<template>
  <div class="cancelled-docs-container">
    <header class="page-header">
      <h2>Documentos cancelados</h2>
    </header>

    <div class="toolbar">
      <button @click="goBack" class="btn btn-return">Regresar</button>
    </div>

    <main class="content-card">
      <div v-if="cancelledDocuments.length === 0" class="empty-state">
        <p>No hay documentos cancelados</p>
      </div>

      <div v-else class="document-list">
        <p>Aquí se mostraría la lista de documentos...</p>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  data() {
    return {
      // En una app real, aquí cargarías los documentos desde tu backend.
      // Si el arreglo está vacío, se muestra el mensaje "No hay documentos".
      cancelledDocuments: []
    };
  },
  methods: {
    // Este método usa Vue Router para navegar a la página anterior en el historial.
    goBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style scoped>
.cancelled-docs-container {
  padding: 2rem;
  background-color: #f0f2f5;
  font-family: sans-serif;
  min-height: 80vh;
}

.page-header h2 {
  font-size: 1.5rem;
  color: #333;
  font-weight: 600;
}

.toolbar {
  margin-top: 1rem;
  margin-bottom: 1.5rem;
}

.btn-return {
  background-color: #e57373;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-return:hover {
  background-color: #ef5350;
}

.content-card {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.07);
  width: 100%;
  min-height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.empty-state p {
  color: #888;
  font-weight: 500;
  font-size: 1.1rem;
}
</style>