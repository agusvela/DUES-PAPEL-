<template>
  <div class="portafolio-container">
    <div class="toolbar">
      <div class="search-bar">
        <i class="ti-search"></i>
        <input type="text" placeholder="Buscar" />
        <i class="ti-filter"></i>
      </div>
      <div class="selection-info">
        <span>Estatus seleccionado(s):</span>
        <span v-if="selectedDocuments.length === 0" class="no-selection">Ninguno seleccionado</span>
        <span v-else class="selection-count">{{ selectedDocuments.length }} seleccionado(s)</span>
      </div>
      <div class="actions">
        <button class="btn-action" :disabled="selectedDocuments.length === 0">Cambiar estatus</button>
        <button class="btn-action" :disabled="selectedDocuments.length === 0">Archivar</button>
      </div>
    </div>

    <div class="document-list">
      <div class="document-item header">
        <div class="col-check"><input type="checkbox" @change="selectAll" :checked="allSelected" /></div>
        <div class="col-user">USUARIO</div>
        <div class="col-subject">ASUNTO</div>
        <div class="col-date">FECHA DE CREACIÓN</div>
      </div>

      <div class="document-item" v-for="doc in documents" :key="doc.id">
        <div class="col-check"><input type="checkbox" v-model="selectedDocuments" :value="doc.id" /></div>
        <div class="col-user">
          <span class="user-name">{{ doc.usuario.nombre }}</span>
          <span class="user-role">{{ doc.usuario.rol }}</span>
        </div>
        <div class="col-subject">
          <div class="badges">
            <span :class="['status-badge', doc.estatus.clase]">{{ doc.estatus.texto }}</span>
            <span class="type-badge">{{ doc.tipo }}</span>
          </div>
          <div class="subject-details">
            <span class="subject-id">{{ doc.asunto.id }}</span>
            <span class="subject-desc">{{ doc.asunto.descripcion }}</span>
          </div>
        </div>
        <div class="col-date">
          <span class="date-text">{{ doc.fechaCreacion }}</span>
          <div class="user-avatars">
            <img :src="avatar.url" :alt="avatar.alt" v-for="avatar in doc.avatars" :key="avatar.alt" />
          </div>
        </div>
      </div>
    </div>

    <div class="pagination">
      <select>
        <option>15</option>
        <option>30</option>
        <option>50</option>
      </select>
      <div class="page-controls">
        <span>1</span>
        <button>Sig.</button>
        <button>Última</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      selectedDocuments: [], // Almacena los IDs de los docs seleccionados
      documents: [
        // Aquí irían los datos de tu backend. Por ahora, usamos datos de ejemplo.
        {
          id: 1,
          usuario: { nombre: 'Felipe Medina', rol: 'Master' },
          estatus: { texto: 'Rechazado', clase: 'rechazado' },
          tipo: 'Orden de firma',
          asunto: { id: 'CP-CPM-2024-14', descripcion: 'test dues' },
          fechaCreacion: '02-10-2024 4:59 PM',
          avatars: [
            { url: 'https://i.pravatar.cc/24?img=1', alt: 'Avatar 1'},
            { url: 'https://i.pravatar.cc/24?img=2', alt: 'Avatar 2'},
          ]
        },
        {
          id: 2,
          usuario: { nombre: 'Cero Papel', rol: 'Admin' },
          estatus: { texto: 'Finalizado', clase: 'finalizado' },
          tipo: 'Contrato',
          asunto: { id: 'CP-CPM-2024-15', descripcion: 'Contrato de servicio' },
          fechaCreacion: '01-10-2024 11:30 AM',
          avatars: [
            { url: 'https://i.pravatar.cc/24?img=3', alt: 'Avatar 3'},
          ]
        },
        // ...más documentos
      ],
    };
  },
  computed: {
    allSelected() {
      // Devuelve true si todos los documentos están seleccionados (para el checkbox principal)
      return this.documents.length > 0 && this.selectedDocuments.length === this.documents.length;
    }
  },
  methods: {
    selectAll(event) {
      this.selectedDocuments = [];
      if (event.target.checked) {
        // Si se marca, añadir todos los IDs a la lista de seleccionados
        this.documents.forEach(doc => {
          this.selectedDocuments.push(doc.id);
        });
      }
    }
  }
};
</script>

<style scoped>
/* ESTILOS GENERALES */
.portafolio-container {
  padding: 2rem;
  background-color: #f4f7f6;
  font-family: sans-serif;
}

/* TOOLBAR */
.toolbar {
  background-color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  margin-bottom: 2rem;
}
.search-bar {
  display: flex;
  align-items: center;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 0.5rem 1rem;
}
.search-bar input {
  border: none;
  outline: none;
  width: 100%;
  margin: 0 0.5rem;
  font-size: 1rem;
}
.search-bar i { color: #888; }

.selection-info { margin: 1rem 0; color: #666; }
.selection-info .no-selection { color: #999; }
.selection-info .selection-count { font-weight: bold; }

.actions .btn-action {
  background-color: #e0e0e0;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 5px;
  font-weight: 600;
  color: #888;
  cursor: pointer;
  margin-right: 0.5rem;
}
.actions .btn-action:not(:disabled) {
  background-color: #6c757d;
  color: white;
}

/* LISTA DE DOCUMENTOS */
.document-list {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.document-item {
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f2f2f2;
}
.document-item:last-child { border-bottom: none; }

.document-item.header {
  color: #666;
  font-weight: bold;
  font-size: 0.8rem;
  text-transform: uppercase;
}
input[type="checkbox"] { transform: scale(1.2); }

/* Columnas */
.col-check { flex: 0 0 5%; }
.col-user { flex: 0 0 20%; display: flex; flex-direction: column; }
.col-subject { flex: 1 1 45%; }
.col-date { flex: 0 0 25%; display: flex; justify-content: space-between; align-items: center; }

.user-name { font-weight: 600; color: #333; }
.user-role { font-size: 0.9rem; color: #777; }

.badges { display: flex; gap: 0.5rem; margin-bottom: 0.3rem; }
.status-badge, .type-badge { padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem; font-weight: bold; color: white; }
.status-badge.rechazado { background-color: #e57373; }
.status-badge.finalizado { background-color: #81c784; }
.type-badge { background-color: #ffb74d; }

.subject-details { display: flex; flex-direction: column; }
.subject-id { font-weight: bold; }
.subject-desc { font-size: 0.9rem; color: #666; }

.date-text { color: #555; }
.user-avatars { display: flex; }
.user-avatars img { border-radius: 50%; border: 2px solid white; margin-left: -8px; }

/* PAGINACIÓN */
.pagination {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 2rem;
  color: #666;
}
.pagination select { margin-right: 1rem; padding: 0.5rem; border-radius: 5px; border: 1px solid #ccc; }
.page-controls { display: flex; align-items: center; gap: 0.5rem; }
.page-controls span { font-weight: bold; }
.page-controls button { background: none; border: 1px solid #ccc; border-radius: 5px; padding: 0.5rem 0.8rem; }
</style>