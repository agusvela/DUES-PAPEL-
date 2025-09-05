<template>
  <div class="search-container">
    <div class="search-card">
      <header class="search-header">
        <h3><i class="ti-filter"></i> Consulta y reportes</h3>
        <select class="header-select">
          <option>Enviados y recibidos</option>
          <option>Solo Enviados</option>
          <option>Solo Recibidos</option>
        </select>
      </header>

      <form @submit.prevent="search" class="search-form">
        <div class="form-row">
          <input type="text" v-model="form.asunto" placeholder="Asunto" />
        </div>
        <div class="form-row">
          <input type="text" v-model="form.remitente" placeholder="Remitente" />
        </div>
        <div class="form-row">
          <input type="text" v-model="form.destinatario" placeholder="Destinatario" />
        </div>
        <div class="form-row multi-input">
          <input type="text" v-model="form.folio" placeholder="Folio" />
          <select v-model="form.tipoDocumento">
            <option value="">Selecciona Tipo de documento</option>
            <option value="contrato">Contrato</option>
            <option value="factura">Factura</option>
          </select>
          <select v-model="form.estatus">
            <option value="">Selecciona estatus</option>
            <option value="firmado">Firmado</option>
            <option value="cancelado">Cancelado</option>
          </select>
        </div>
        
        <div class="date-section">
          <h4>Buscar por fecha</h4>
          <div class="form-row multi-input">
            <div class="date-input">
              <input type="text" v-model="form.fechaDesde" placeholder="dd/mm/aaaa" />
              <i class="ti-calendar"></i>
            </div>
            <div class="date-input">
              <input type="text" v-model="form.fechaHasta" placeholder="dd/mm/aaaa" />
              <i class="ti-calendar"></i>
            </div>
          </div>
        </div>

        <div class="action-buttons">
          <button type="button" @click="clearForm" class="btn btn-secondary">
            <i class="ti-trash"></i> Limpiar
          </button>
          <button type="submit" class="btn btn-primary">
            <i class="ti-search"></i> Buscar
          </button>
        </div>
      </form>
    </div>

    <div class="results-card">
      <p v-if="!hasSearched">No hay documentos recibidos</p>
      </div>
  </div>
</template>

<script>
const initialFormState = {
  asunto: '',
  remitente: '',
  destinatario: '',
  folio: '',
  tipoDocumento: '',
  estatus: '',
  fechaDesde: '',
  fechaHasta: ''
};

export default {
  data() {
    return {
      form: { ...initialFormState },
      searchResults: [],
      hasSearched: false
    };
  },
  methods: {
    search() {
      this.hasSearched = true;
      // En una app real, aquí harías la llamada a la API con los datos del formulario
      console.log("Buscando con los siguientes filtros:", this.form);
      
      // Simulación: por ahora no encontramos resultados
      this.searchResults = []; 
    },
    clearForm() {
      this.form = { ...initialFormState };
      this.hasSearched = false;
      console.log("Formulario limpiado");
    }
  }
};
</script>

<style scoped>
.search-container {
  padding: 2rem;
  background-color: #f0f2f5;
  font-family: sans-serif;
}

.search-card, .results-card {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

/* Encabezado */
.search-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
}
.search-header h3 {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #337ab7;
}
.search-header select {
  border: 1px solid #ccc;
  padding: 0.5rem;
  border-radius: 5px;
}

/* Formulario */
.search-form { display: flex; flex-direction: column; gap: 1rem; }
.form-row { width: 100%; }
.form-row.multi-input { display: flex; gap: 1rem; }
.form-row.multi-input > * { flex: 1; }

input[type="text"], select {
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 1rem;
}

.date-section { margin-top: 1rem; }
.date-section h4 { font-weight: 500; color: #555; margin-bottom: 0.5rem; }
.date-input { position: relative; display: flex; align-items: center; }
.date-input i { position: absolute; right: 1rem; color: #888; }

/* Botones */
.action-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 1.5rem;
}
.btn {
  padding: 0.7rem 1.5rem;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
}
.btn-primary {
  background-color: #e57373;
  color: white;
  border: 1px solid #e57373;
}
.btn-secondary {
  background-color: white;
  color: #e57373;
  border: 1px solid #e57373;
}

/* Resultados */
.results-card {
  margin-top: 2rem;
  text-align: center;
  color: #888;
  font-weight: bold;
}
</style>