<template>
  <div class="organization-container">
    <div class="welcome-banner">
      <div class="text-content">
        <p class="pre-title">Organizaciones</p>
        <h1>Bienvenido a Organizaciones de trabajo Cero Papel</h1>
        <p class="subtitle">¡Organízate! Configura tu propio entorno de trabajo.</p>
        <button class="btn btn-primary">Agregar organización</button>
      </div>
      <div class="illustration-content">
        <img src="https://storyset.com/images/organizing-projects.svg" alt="Ilustración de personas organizando proyectos" />
      </div>
    </div>

    <div class="organization-list">
      <div class="organization-item" v-for="org in organizations" :key="org.id">
        <button class="expand-btn"><i class="ti-angle-down"></i></button>
        <div class="logo-placeholder">{{ org.logoText }}</div>
        <div class="org-name">Organización: {{ org.name }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      // En una app real, esta lista vendría de tu backend
      organizations: [
        { id: 1, name: 'Dues', logoText: 'DUES' }
      ]
    };
  }
};
</script>

<style scoped>
.organization-container {
  padding: 2rem;
  background-color: #f0f2f5;
  font-family: sans-serif;
}

/* Banner de Bienvenida */
.welcome-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #e9ecef;
  padding: 2rem 3rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.welcome-banner .text-content {
  flex: 1;
}

.text-content .pre-title {
  font-weight: 600;
  color: #666;
}

.text-content h1 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-top: 0.5rem;
  margin-bottom: 1rem;
  max-width: 500px;
}

.text-content .subtitle {
  font-size: 1.1rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.btn-primary {
  background-color: #e57373;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.welcome-banner .illustration-content {
  flex: 1;
  max-width: 400px;
}

.illustration-content img {
  width: 100%;
  height: auto;
}

/* Lista de Organizaciones */
.organization-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.organization-item {
  display: flex;
  align-items: center;
  background-color: white;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.expand-btn {
  background-color: #34495e;
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 5px;
  font-size: 1.2rem;
  cursor: pointer;
  margin-right: 1.5rem;
}

.logo-placeholder {
  font-weight: bold;
  font-size: 1.5rem;
  color: #888;
  margin-right: 1.5rem;
}

.org-name {
  font-weight: 500;
  color: #333;
}
</style>