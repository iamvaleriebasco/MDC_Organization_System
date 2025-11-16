<template>
  <form @submit.prevent="handleSubmit">
    <div class="mb-3">
      <label for="orgName" class="form-label">Organization Name</label>
      <input type="text" class="form-control" id="orgName" v-model="formData.name" required>
    </div>
    <div class="mb-3">
      <label for="orgDescription" class="form-label">Description</label>
      <textarea class="form-control" id="orgDescription" v-model="formData.description" rows="3"></textarea>
    </div>
    <button type="submit" class="btn btn-primary">{{ isEditing ? 'Update' : 'Add' }} Organization</button>
  </form>
</template>

<script setup>
import { defineEmits, defineProps, reactive } from 'vue'

const props = defineProps({
  organization: {
    type: Object,
    default: () => ({ name: '', description: '' })
  },
  isEditing: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['submit'])

const formData = reactive({
  name: props.organization.name || '',
  description: props.organization.description || ''
})

const handleSubmit = () => {
  emit('submit', { ...formData, id: props.organization.id })
}
</script>