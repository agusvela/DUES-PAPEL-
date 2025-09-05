<template>
  <div class="reports-container">
    <div class="reports-content">
      <div class="new-report-button-wrapper">
        <button class="btn btn-primary">Nuevo Reporte</button>
      </div>

      <div class="main-panel">
        <div class="text-content">
          <h1>Analítica Cero Papel</h1>
          <p class="subtitle">
            Programa tus reportes, mide tu productividad y más
          </p>
          <p v-if="reports.length === 0" class="status-message">
            ¡Actualmente no tienes reportes configurados!
          </p>
        </div>

        <div class="illustration-content">
          <img src="https://storyset.com/images/data-reports.svg" alt="Ilustración de personas analizando reportes" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      // Cuando tengas reportes, los cargarás en este arreglo.
      // Si el arreglo está vacío, se muestra el mensaje de estado.
      reports: []
    };
  }
};
</script>

<style scoped>
.reports-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh; /* Ocupa casi toda la altura de la pantalla */
  background-color: #f8f9fa;
  font-family: sans-serif;
  padding: 2rem;
}

.reports-content {
  position: relative; /* Necesario para posicionar el botón */
  width: 100%;
  max-width: 1000px;
}

.new-report-button-wrapper {
  position: absolute;
  top: 0;
  right: 0;
}

.btn-primary {
  background-color: #e57373;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}
.btn-primary:hover {
  background-color: #ef5350;
}

.main-panel {
  display: flex;
  align-items: center;
  gap: 2rem;
  width: 100%;
  margin-top: 4rem; /* Espacio para el botón */
}

.text-content {
  flex: 1;
}

.text-content h1 {
  font-size: 3rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.text-content .subtitle {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.text-content .status-message {
  font-size: 1.1rem;
  color: #c0392b;
  font-weight: 500;
}

.illustration-content {
  flex: 1;
}

.illustration-content img {
  max-width: 100%;
  height: auto;
}
</style>