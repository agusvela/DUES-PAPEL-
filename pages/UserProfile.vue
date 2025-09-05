<template>
  <div class="profile-container">
    <div class="profile-grid">
      <div class="profile-card">
        <header class="card-header">
          <h3>Datos de usuario</h3>
          <button class="btn btn-sm">Editar datos personales</button>
        </header>
        <div class="card-body user-info">
          <img :src="user.avatarUrl" alt="Avatar de usuario" class="avatar">
          <div class="user-details">
            <p><a :href="'mailto:' + user.email" class="email-link">{{ user.email }}</a></p>
            <p><strong>Área</strong></p>
            <p>{{ user.area }}</p>
            <p><strong>Puesto</strong></p>
            <p>{{ user.puesto }}</p>
          </div>
        </div>
      </div>

      <div class="profile-card">
        <header class="card-header">
          <h3>Firma digital</h3>
          <div>
            <button class="btn btn-sm">Subir firma</button>
            <button class="btn btn-sm">Capturar firma</button>
          </div>
        </header>
        <div class="card-body signature-area">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Brad-Smith-Signature.svg" alt="Firma digital del usuario">
        </div>
      </div>

      <div class="profile-card">
        <header class="card-header">
          <h3>Archivo Cer</h3>
        </header>
        <div class="card-body file-status">
          <p v-if="!user.hasCerFile" class="status-missing">No cuenta con archivo</p>
          <p v-else class="status-ok">Archivo cargado</p>
        </div>
      </div>
      
      <div class="profile-card">
        <header class="card-header">
          <h3>Archivo Key</h3>
          <button class="btn btn-sm">Subir archivos</button>
        </header>
        <div class="card-body file-status">
          <p v-if="!user.hasKeyFile" class="status-missing">No cuenta con archivo</p>
          <p v-else class="status-ok">Archivo cargado</p>
        </div>
      </div>
    </div>

    <div class="profile-card full-width">
      <header class="card-header">
        <h3>Administrar permisos</h3>
      </header>
      <div class="card-body permissions-filter">
        <input type="text" placeholder="Filtrar" />
        <button class="btn btn-primary"><i class="ti-search"></i> Filtrar</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      user: {
        avatarUrl: 'https://i.pravatar.cc/80',
        email: 'sistemas@dues.com.mx',
        area: 'Sistemas',
        puesto: 'Sistemas',
        hasCerFile: false,
        hasKeyFile: false,
      }
    };
  }
};
</script>

<style scoped>
.profile-container {
  padding: 2rem;
  background-color: #f0f2f5;
  font-family: sans-serif;
}

/* El Layout Principal con CSS Grid */
.profile-grid {
  display: grid;
  grid-template-columns: 1fr 1fr; /* Dos columnas de igual tamaño */
  gap: 2rem; /* Espacio entre tarjetas */
  margin-bottom: 2rem;
}

/* Estilo base para todas las tarjetas */
.profile-card {
  background-color: white;
  border: 1px solid #e0e7ff;
  border-left: 4px solid #a5b4fc;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.profile-card.full-width {
  grid-column: 1 / -1; /* Ocupa todas las columnas de la cuadrícula */
}

/* Encabezados de las tarjetas */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid #eee;
}
.card-header h3 {
  margin: 0;
  font-size: 1.2rem;
  color: #333;
}
.card-header .btn-sm {
  background-color: #f0f2f5;
  border: 1px solid #ccc;
  padding: 0.4rem 0.8rem;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  margin-left: 0.5rem;
}

/* Contenido específico de las tarjetas */
.card-body { min-height: 100px; }
.user-info { display: flex; align-items: center; gap: 1.5rem; }
.avatar { border-radius: 50%; }
.user-details p { margin: 0.3rem 0; }
.user-details .email-link { color: #c0392b; text-decoration: none; }

.signature-area img {
  width: 100%;
  max-height: 120px;
  object-fit: contain;
  border: 1px dashed #ccc;
  border-radius: 5px;
  padding: 1rem;
}

.file-status { display: flex; align-items: center; }
.status-missing { color: #c0392b; font-weight: 500; }
.status-ok { color: #27ae60; font-weight: 500; }

.permissions-filter { display: flex; gap: 0.5rem; }
.permissions-filter input { flex-grow: 1; padding: 0.7rem; border: 1px solid #ccc; border-radius: 5px; }
.btn-primary { background-color: #e57373; color: white; border: none; padding: 0.7rem 1.5rem; border-radius: 5px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 0.5rem; }
</style>