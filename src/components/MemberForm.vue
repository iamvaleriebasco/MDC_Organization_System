<template>
  <form @submit.prevent="handleSubmit">
    <div class="mb-3">
      <label for="memberName" class="form-label">Member Name</label>
      <input type="text" class="form-control" id="memberName" v-model="formData.name" required>
    </div>
    <div class="mb-3">
      <label for="memberRole" class="form-label">Role</label>
      <input type="text" class="form-control" id="memberRole" v-model="formData.role" required>
    </div>
    <button type="submit" class="btn btn-primary">{{ isEditing ? 'Update' : 'Add' }} Member</button>
  </form>
</template>

<script setup>
import { defineEmits, defineProps, reactive } from 'vue'

const props = defineProps({
  member: {
    type: Object,
    default: () => ({ name: '', role: '' })
  },
  isEditing: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['submit'])

const formData = reactive({
  name: props.member.name || '',
  role: props.member.role || ''
})

const handleSubmit = () => {
  emit('submit', { ...formData, id: props.member.id })
}
</script>