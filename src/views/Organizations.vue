<template>
  <div class="container mt-5">
    <h2>Organizations</h2>
    <div v-if="organizations.length === 0" class="alert alert-info">
      No organizations found. Please add some from the Admin panel.
    </div>
    <div v-else class="row">
      <!--1. Loop over arrays-->
      <div class="col-md-4 mb-4" v-for="org in organizations" :key="org.id">
        <div class="card org-card">
          <div class="card-header org-header">
            {{ org.name }}
          </div>
          <div class="card-body">
            <p class="card-text">{{ org.description }}</p>
            <h6>Members:</h6>
            <ul class="list-group list-group-flush">
              <li class="list-group-item" v-for="member in org.members" :key="member.id">
                {{ member.name }} - {{ member.role }}
              </li>
            </ul>
            <div v-if="org.members.length === 0" class="text-muted">No members yet.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'

const organizations = ref([])

const fetchOrganizations = async () => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
    organizations.value = response.data.map(user => ({
      id: user.id,
      name: `Organization ${user.id}`,
      description: `Description for ${user.company.name}`,
      members: [
        { id: 1, name: user.name, role: 'Manager' },
        { id: 2, name: `${user.name} Assistant`, role: 'Assistant' }
      ]
    }))
    localStorage.setItem('organizations', JSON.stringify(organizations.value))
  } catch (error) {
    console.error('Error fetching organizations:', error)
    const stored = localStorage.getItem('organizations')
    if (stored) {
      organizations.value = JSON.parse(stored)
    }
  }
}

onMounted(() => {
  fetchOrganizations()
})
</script>

<style scoped>
.org-card {
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background: #ffffff;
  border-left: 6px solid #6c63ff; /* colorful left border */
}

.org-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.org-header {
  font-weight: 700;
  color: white;
  padding: 0.75rem 1rem;
  border-radius: 12px 12px 0 0;
  background: linear-gradient(135deg, #6c63ff, #00c6ff);
}

.card-text {
  color: #555;
  margin-bottom: 1rem;
}

.list-group-item {
  border: none;
  padding: 0.5rem 0;
  color: #444;
}

.text-muted {
  font-style: italic;
  font-size: 0.9rem;
}
</style>
