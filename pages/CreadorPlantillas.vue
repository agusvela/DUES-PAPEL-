<template>
  <div class="template-selector-container">
    <header class="main-header">
      <h1>Selecciona un formato de documento</h1>
      <p>
        Agiliza tu trabajo seleccionando una de las plantillas predeterminadas. También puedes crearla desde cero dando click en el botón "Nueva plantilla".
      </p>
    </header>

    <div class="toolbar">
      <button class="btn btn-primary">Nueva plantilla</button>
      <div class="filter-toggles">
        <button 
          :class="{ active: activeFilter === 'mas-usados' }" 
          @click="activeFilter = 'mas-usados'"
        >
          Los más usados
        </button>
        <button 
          :class="{ active: activeFilter === 'recientes' }" 
          @click="activeFilter = 'recientes'"
        >
          Recientes
        </button>
      </div>
    </div>

    <div class="filter-bar">
      <input type="text" v-model="filters.search" placeholder="Palabras claves o nombre del formato" />
      <select v-model="filters.type">
        <option value="">Selecciona el tipo de documento</option>
        <option value="factura">Factura</option>
        <option value="contrato">Contrato</option>
        <option value="requisicion">Requisición de compra</option>
      </select>
    </div>

    <div class="pagination">
      <button class="active">1</button>
    </div>

    <div class="template-gallery">
      <div class="template-card" v-for="template in filteredTemplates" :key="template.id">
        <h4 class="template-title">{{ template.title }}</h4>
        <img :src="template.imageUrl" :alt="`Plantilla de ${template.title}`" class="template-preview" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeFilter: 'mas-usados',
      filters: {
        search: '',
        type: '',
      },
      // En una app real, esta lista vendría de tu backend
      templates: [
        { id: 1, title: 'HOTELERIA DUES HOME', type: 'factura', imageUrl: 'https://i.imgur.com/nJgq21D.png' },
        { id: 2, title: 'HOTEL COLLECTION', type: 'factura', imageUrl: 'https://i.imgur.com/nJgq21D.png' },
        { id: 3, title: 'INSUMOS', type: 'factura', imageUrl: 'https://i.imgur.com/nJgq21D.png' },
        { id: 4, title: 'E COMMERCE', type: 'factura', imageUrl: 'https://i.imgur.com/nJgq21D.png' },
        { id: 5, title: 'COPPEL', type: 'contrato', imageUrl: 'https://i.imgur.com/nJgq21D.png' },
        { id: 6, title: 'DPORTENIS', type: 'contrato', imageUrl: 'https://i.imgur.com/nJgq21D.png' },
        { id: 7, title: 'DRAPES', type: 'contrato', imageUrl: 'https://i.imgur.com/nJgq21D.png' },
        { id: 8, title: 'Requisición de compra', type: 'requisicion', imageUrl: 'https://i.imgur.com/nJgq21D.png' },
      ],
    };
  },
  computed: {
    // Esta es la parte "mágica": una propiedad que se recalcula automáticamente
    // cada vez que los filtros o la lista de plantillas cambian.
    filteredTemplates() {
      let filtered = this.templates;

      // Filtrar por texto de búsqueda
      if (this.filters.search) {
        const searchTerm = this.filters.search.toLowerCase();
        filtered = filtered.filter(template => 
          template.title.toLowerCase().includes(searchTerm)
        );
      }

      // Filtrar por tipo de documento
      if (this.filters.type) {
        filtered = filtered.filter(template => 
          template.type === this.filters.type
        );
      }

      return filtered;
    }
  }
};
</script>

<style scoped>
.template-selector-container {
  padding: 2rem;
  background-color: #f0f2f5;
  font-family: sans-serif;
}

/* Encabezado */
.main-header {
  text-align: center;
  margin-bottom: 2rem;
}
.main-header h1 { color: #333; }
.main-header p { color: #666; max-width: 600px; margin: 0.5rem auto 0; }

/* Barra de herramientas */
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.btn {
  padding: 0.7rem 1.5rem;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  border: none;
}
.btn-primary {
  background-color: #34495e;
  color: white;
}
.filter-toggles button {
  background-color: #e0e0e0;
  color: #555;
  border: none;
  padding: 0.6rem 1.2rem;
  cursor: pointer;
}
.filter-toggles button.active {
  background-color: #e57373;
  color: white;
}
.filter-toggles button:first-of-type { border-top-left-radius: 5px; border-bottom-left-radius: 5px; }
.filter-toggles button:last-of-type { border-top-right-radius: 5px; border-bottom-right-radius: 5px; }

/* Barra de filtros */
.filter-bar {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}
.filter-bar input, .filter-bar select {
  flex: 1;
  padding: 0.8rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 1rem;
}

/* Paginación */
.pagination {
  margin-bottom: 2rem;
}
.pagination button {
  background-color: #337ab7;
  color: white;
  border: none;
  font-weight: bold;
  border-radius: 5px;
  min-width: 35px;
  padding: 0.5rem 0.8rem;
}

/* Galería de plantillas */
.template-gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* Cuadrícula de 4 columnas */
  gap: 2rem; /* Espacio entre tarjetas */
}
.template-card {
  text-align: center;
}
.template-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: #444;
  margin-bottom: 0.5rem;
}
.template-preview {
  width: 100%;
  border: 1px solid #ddd;
  background-color: white;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}
.template-preview:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.15);
}
</style>