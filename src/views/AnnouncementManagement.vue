<template>
  <div class="container">
    <div class="row">
      <div class="col-md-8">
        <h2>Announcements</h2>
        <div v-if="announcements.length === 0" class="alert alert-info">
          No announcements published yet.
        </div>
        <ul class="list-group">
          <li
            v-for="announcement in announcements"
            :key="announcement.id"
            class="list-group-item d-flex justify-content-between align-items-start"
          >
            <div class="ms-2 me-auto">
              <div class="fw-bold">{{ announcement.title }}</div>
              <small class="text-muted">
                Published: {{ new Date(announcement.date).toLocaleDateString() }}
              </small>
              <p class="mb-0">{{ announcement.content }}</p>
            </div>
            <div class="actions">
              <button @click="editAnnouncement(announcement)" class="btn btn-sm btn-outline-secondary me-2">
                Edit
              </button>
              <button @click="removeAnnouncement(announcement.id)" class="btn btn-sm btn-outline-danger">
                Remove
              </button>
            </div>
          </li>
        </ul>
      </div>

      <div class="col-md-4">
        <h3>{{ isEditing ? 'Edit Announcement' : 'Add New Announcement' }}</h3>
        <form @submit.prevent="saveAnnouncement">
          <div class="mb-3">
            <label for="title" class="form-label">Title</label>
            <input
              type="text"
              class="form-control"
              id="title"
              v-model="form.title"
              required
            />
          </div>
          <div class="mb-3">
            <label for="content" class="form-label">Content</label>
            <textarea
              class="form-control"
              id="content"
              rows="4"
              v-model="form.content"
              required
            ></textarea>
          </div>
          <button type="submit" class="btn btn-primary me-2">
            {{ isEditing ? 'Update Announcement' : 'Publish Announcement' }}
          </button>
          <button v-if="isEditing" type="button" @click="resetForm" class="btn btn-secondary">
            Cancel Edit
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';

// Initial dummy data for demonstration
const initialAnnouncements = [
  { id: 1, title: 'System Maintenance', content: 'The system will undergo maintenance tonight from 10 PM to 12 AM.', date: Date.now() },
  { id: 2, title: 'New Feature Rollout', content: 'We have successfully launched the new member tracking feature.', date: Date.now() - 86400000 }, // Yesterday
];

const announcements = ref(initialAnnouncements);
const nextId = ref(announcements.value.length + 1);

const defaultForm = {
  id: null,
  title: '',
  content: '',
  date: null,
};

const form = reactive({ ...defaultForm });
const isEditing = computed(() => form.id !== null);

// --- CRUD Operations (Frontend Demo) ---

const saveAnnouncement = () => {
  if (isEditing.value) {
    // Update existing announcement
    const index = announcements.value.findIndex(a => a.id === form.id);
    if (index !== -1) {
      announcements.value[index] = { ...form };
    }
  } else {
    // Add new announcement
    const newAnnouncement = {
      ...form,
      id: nextId.value++,
      date: Date.now(),
    };
    announcements.value.unshift(newAnnouncement); // Add to the top
  }
  
  // Reset form
  resetForm();
};

const editAnnouncement = (announcement) => {
  Object.assign(form, announcement);
};

const removeAnnouncement = (id) => {
  if (confirm('Are you sure you want to remove this announcement?')) {
    announcements.value = announcements.value.filter(a => a.id !== id);
    if (form.id === id) {
      resetForm(); // Clear the form if the edited item was removed
    }
  }
};

const resetForm = () => {
  Object.assign(form, defaultForm);
};

</script>

<style scoped>
.container {
  padding-top: 2rem;
  padding-bottom: 2rem;
}
.list-group-item {
  margin-bottom: 10px;
  border-left: 5px solid #007bff; /* Highlight */
}
.list-group-item:last-child {
  margin-bottom: 0;
}
.actions button {
  white-space: nowrap; /* Keep buttons together */
}
</style>