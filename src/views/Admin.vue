<template>
  <div class="container mt-5">
    <h2>Admin Panel</h2>
    <div class="container my-5">
  <div class="row">
    <div class="col-md-6">
      <!-- Organizations section -->
    </div>
    <div class="col-md-6">
      <!-- Members section -->
    </div>
  </div>
</div>

    
    <!-- Organization Management -->
    <div class="row">
      <div class="col-md-6">
        <h3>Organizations</h3>
        <OrgForm 
          :organization="editingOrg" 
          :is-editing="isEditingOrg" 
          @submit="handleOrgSubmit" 
        />
        <ul class="list-group mt-3">
          <li class="list-group-item d-flex justify-content-between align-items-center" 
              v-for="org in organizations" :key="org.id">
            {{ org.name }}
            <div>
              <button class="btn btn-sm btn-warning me-2" @click="editOrg(org)">Edit</button>
              <button class="btn btn-sm btn-danger" @click="deleteOrg(org.id)">Delete</button>
            </div>
          </li>
        </ul>
      </div>
      
      <!-- Member Management -->
      <div class="col-md-6">
        <h3>Members</h3>
        <div class="mb-3">
          <label for="orgSelect" class="form-label">Select Organization</label>
          <select class="form-select" id="orgSelect" v-model="selectedOrgId">
            <option value="">Choose organization</option>
            <option v-for="org in organizations" :key="org.id" :value="org.id">{{ org.name }}</option>
          </select>
        </div>
        <MemberForm 
          v-if="selectedOrgId"
          :member="editingMember" 
          :is-editing="isEditingMember" 
          @submit="handleMemberSubmit" 
        />
        <ul class="list-group mt-3" v-if="selectedOrgId">
          <!--1. Loop over arrays-->
          <li class="list-group-item d-flex justify-content-between align-items-center" 
              v-for="member in selectedOrg.members" :key="member.id">
            {{ member.name }} - {{ member.role }}
            <div>
              <button class="btn btn-sm btn-warning me-2" @click="editMember(member)">Edit</button>
              <button class="btn btn-sm btn-danger" @click="deleteMember(member.id)">Delete</button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import MemberForm from '../components/MemberForm.vue'
import OrgForm from '../components/OrgForm.vue'

const organizations = ref([])
const editingOrg = reactive({ name: '', description: '' })
const isEditingOrg = ref(false)
const selectedOrgId = ref('')
const editingMember = reactive({ name: '', role: '' })
const isEditingMember = ref(false)

const selectedOrg = computed(() => {
  return organizations.value.find(org => org.id === parseInt(selectedOrgId.value))
})

const loadOrganizations = () => {
  const stored = localStorage.getItem('organizations')
  if (stored) {
    organizations.value = JSON.parse(stored)
  } else {
    // Initialize with some sample data if none exists
    organizations.value = [
      { id: 1, name: 'Tech Corp', description: 'Technology company', members: [] },
      { id: 2, name: 'Design Studio', description: 'Creative design agency', members: [] }
    ]
    saveOrganizations()
  }
}

const saveOrganizations = () => {
  localStorage.setItem('organizations', JSON.stringify(organizations.value))
}

const handleOrgSubmit = (orgData) => {
  if (isEditingOrg.value) {
    const index = organizations.value.findIndex(org => org.id === orgData.id)
    organizations.value[index] = { ...orgData, members: organizations.value[index].members }
  } else {
    const newId = Math.max(...organizations.value.map(org => org.id), 0) + 1
    organizations.value.push({ ...orgData, id: newId, members: [] })
  }
  saveOrganizations()
  resetOrgForm()
}

const editOrg = (org) => {
  editingOrg.name = org.name
  editingOrg.description = org.description
  editingOrg.id = org.id
  isEditingOrg.value = true
}

const deleteOrg = (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this organization?");

  if (!confirmDelete) {
    return; // stop if user canceled
  }

  organizations.value = organizations.value.filter(org => org.id !== id);
  saveOrganizations();

  if (selectedOrgId.value === id.toString()) {
    selectedOrgId.value = '';
  }
};

const resetOrgForm = () => {
  editingOrg.name = ''
  editingOrg.description = ''
  editingOrg.id = null
  isEditingOrg.value = false
}

const handleMemberSubmit = (memberData) => {
  const org = selectedOrg.value
  if (isEditingMember.value) {
    const index = org.members.findIndex(member => member.id === memberData.id)
    org.members[index] = memberData
  } else {
    const newId = Math.max(...org.members.map(member => member.id), 0) + 1
    org.members.push({ ...memberData, id: newId })
  }
  saveOrganizations()
  resetMemberForm()
}

const editMember = (member) => {
  editingMember.name = member.name
  editingMember.role = member.role
  editingMember.id = member.id
  isEditingMember.value = true
}

const deleteMember = (id) => {
  selectedOrg.value.members = selectedOrg.value.members.filter(member => member.id !== id)
  saveOrganizations()
}

const resetMemberForm = () => {
  editingMember.name = ''
  editingMember.role = ''
  editingMember.id = null
  isEditingMember.value = false
}

onMounted(() => {
  loadOrganizations()
})
</script>