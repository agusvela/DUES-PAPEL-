<template>
  <div>
    <div class="row">
      <div
        class="col-md-6 col-xl-3"
        v-for="card in summaryCards"
        :key="card.title"
      >
        <div class="summary-card">
          <div class="summary-card-number">{{ card.value }}</div>
          <div class="summary-card-title">{{ card.title }}</div>
        </div>
      </div>
    </div>

    <div class="row">
      <div class="col-12">
        <div class="list-card">
          <h3 class="list-card-header">Recibidos</h3>
          <div
            class="list-item"
            v-for="item in recibidosItems"
            :key="item.label"
          >
            <div class="item-info">
              <span class="item-count">{{ item.count }}</span>
              <span class="item-label">{{ item.label }}</span>
            </div>
            <a href="#" class="item-action">Revisar documento</a>
          </div>
        </div>
      </div>

      <div class="col-12">
        <div class="list-card">
          <h3 class="list-card-header">Enviados</h3>
          <div
            class="list-item"
            v-for="item in enviadosItems"
            :key="item.label"
          >
            <div class="item-info">
              <span class="item-count">{{ item.count }}</span>
              <span class="item-label">{{ item.label }}</span>
            </div>
            <a href="#" class="item-action">Revisar documento</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Ya no necesitamos las gráficas, así que el script es más simple.
export default {
  /**
   * Reemplazamos los datos de ejemplo con los datos reales de la app
   */
  data() {
    return {
      // Datos para las 4 tarjetas de resumen de arriba
      summaryCards: [
        {
          title: "Documentos que requieren mi firma",
          value: "1",
        },
        {
          title: "Documentos en proceso de firmas",
          value: "1",
        },
        {
          title: "Documentos con vencimiento pronto (5 días)",
          value: "0",
        },
        {
          title: "Documentos vencidos",
          value: "0",
        },
      ],
      // Datos para la lista de "Recibidos"
      recibidosItems: [
        { count: 0, label: "Documentos sin leer" },
        { count: 0, label: "Documentos en proceso de cancelación" },
      ],
      // Datos para la lista de "Enviados"
      enviadosItems: [
        { count: 3, label: "Documentos finalizados" },
        { count: 0, label: "Documentos sin leer" },
        { count: 1, label: "Documentos en proceso de firmas" },
        { count: 0, label: "Documentos en proceso de cancelación" },
        { count: 0, label: "Documentos con vencimiento pronto" },
        { count: 0, label: "Documentos vencidos" },
      ],
    };
  },
};
</script>

<style scoped>
/* Estilos para las tarjetas de resumen rojas */
.summary-card {
  background-color: #a63434; /* Un tono de rojo oscuro */
  color: white;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  text-align: left;
}

.summary-card-number {
  font-size: 2.5rem;
  font-weight: bold;
  line-height: 1;
}

.summary-card-title {
  font-size: 1rem;
  margin-top: 10px;
}

/* Estilos para las tarjetas de listas blancas */
.list-card {
  background-color: #ffffff;
  border: 1px solid #e3e3e3;
  border-radius: 8px;
  padding: 25px;
  margin-bottom: 25px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.list-card-header {
  font-size: 1.3rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

/* Estilos para cada fila de la lista */
.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #f2f2f2;
}
.list-item:last-child {
  border-bottom: none;
}

.item-info {
  display: flex;
  align-items: center;
}

.item-count {
  font-weight: bold;
  font-size: 1.1rem;
  color: #333;
  min-width: 30px; /* Alinea los números */
}

.item-label {
  color: #555;
  margin-left: 15px;
}

.item-action {
  color: #e57373; /* Mismo rojo que el botón de la navbar */
  font-weight: 600;
  text-decoration: none;
  font-size: 0.9rem;
}
.item-action:hover {
  text-decoration: underline;
}
</style>