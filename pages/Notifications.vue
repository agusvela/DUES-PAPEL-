<template>
  <div class="notifications-container">
    <div class="toolbar">
      <button class="btn-mark-read" :disabled="selectedNotifications.length === 0">
        Marcar como leído
      </button>
      <div class="pagination">
        <button
          v-for="page in totalPages"
          :key="page"
          :class="{ active: page === currentPage }"
          @click="currentPage = page"
        >
          {{ page }}
        </button>
      </div>
    </div>

    <div class="notification-list">
      <div
        class="notification-item"
        v-for="notification in notifications"
        :key="notification.id"
      >
        <input type="checkbox" v-model="selectedNotifications" :value="notification.id" class="notification-check" />
        <div class="notification-content">
          <p class="main-text">
            El documento [<strong>{{ notification.documentId }}</strong>] {{ notification.actionText }}
          </p>
          <p class="timestamp">{{ notification.timestamp }}</p>
        </div>
        <div class="notification-details">
          <span>{{ notification.details }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      selectedNotifications: [],
      currentPage: 1,
      totalPages: 2,
      notifications: [
        // Datos de ejemplo. Esto vendría de tu backend.
        {
          id: 1,
          documentId: 'SIS-STMS-2023-5',
          actionText: 'fue cancelado por el creador',
          timestamp: '27-10-2023 12:23 PM',
          details: 'Se canceló un documento'
        },
        {
          id: 2,
          documentId: 'SIS-STMS-2023-4',
          actionText: 'fue cancelado por el creador',
          timestamp: '27-10-2023 12:24 PM',
          details: 'Se canceló un documento'
        },
        {
          id: 3,
          documentId: 'SIS-STMS-2023-4',
          actionText: 'fue cancelado por el creador',
          timestamp: '27-10-2023 12:24 PM',
          details: 'Se canceló un documento'
        },
        {
          id: 4,
          documentId: 'SIS-STMS-2023-4',
          actionText: 'fue cancelado por el creador',
          timestamp: '27-10-2023 12:24 PM',
          details: 'Se canceló un documento'
        },
        {
          id: 5,
          documentId: 'SIS-STMS-2023-3',
          actionText: 'fue cancelado por el creador',
          timestamp: '27-10-2023 12:25 PM',
          details: 'Se canceló un documento'
        }
      ]
    };
  }
};
</script>

<style scoped>
.notifications-container {
  padding: 2rem;
  background-color: #f0f2f5;
  font-family: sans-serif;
}

/* TOOLBAR Y PAGINACIÓN */
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.btn-mark-read {
  background-color: #e57373;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-mark-read:disabled {
  background-color: #e0e0e0;
  color: #a0a0a0;
  cursor: not-allowed;
}

.pagination button {
  background-color: white;
  border: 1px solid #ccc;
  color: #333;
  padding: 0.5rem 0.8rem;
  min-width: 35px;
  text-align: center;
  cursor: pointer;
}

.pagination button.active {
  background-color: #337ab7;
  color: white;
  border-color: #337ab7;
  font-weight: bold;
}

.pagination button:first-of-type {
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
}
.pagination button:last-of-type {
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  border-left: none;
}

/* LISTA DE NOTIFICACIONES */
.notification-list {
  display: flex;
  flex-direction: column;
  gap: 1rem; /* Espacio entre notificaciones */
}

.notification-item {
  display: flex;
  align-items: center;
  background-color: white;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.07);
  transition: box-shadow 0.2s;
}

.notification-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.notification-check {
  margin-right: 1.5rem;
  transform: scale(1.2);
}

.notification-content {
  flex-grow: 1; /* Ocupa el espacio disponible */
}

.notification-content p {
  margin: 0;
}

.main-text {
  color: #333;
}

.timestamp {
  font-size: 0.85rem;
  color: #888;
  margin-top: 0.25rem;
}

.notification-details {
  font-size: 0.9rem;
  color: #555;
}
</style>