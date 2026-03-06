<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useForm } from '@tanstack/vue-form'
import { Textarea } from '@/components/ui/textarea'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { projectsShowQueryKey, projectsTasksUpdateMutation } from '@/client/@tanstack/vue-query.gen'
import type { ProjectTaskResource } from '@/client/types.gen'
import { ListCheck } from 'lucide-vue-next'
import Spinner from '@/components/ui/spinner/Spinner.vue'

const editTaskSchema = z.object({
  title: z.string().min(1, 'Název je povinný').max(64, 'Název může mít maximálně 64 znaků'),
  description: z.string().min(1, 'Popis je povinný').max(255, 'Popis může mít maximálně 256 znaků'),
})

const { task, isOpen } = defineProps<{
  isOpen: boolean
  task: ProjectTaskResource
}>()

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
}>()

const queryClient = useQueryClient()

const editTaskMut = useMutation({
  ...projectsTasksUpdateMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: Number(task.project_id) } }),
    })
  },
})

const form = useForm({
  defaultValues: {
    title: task.title || '',
    description: task.description || '',
  },
  validators: {
    onSubmit: editTaskSchema,
  },
  onSubmit: async ({ value }) => {
    editTaskMut.mutate({
      path: { project: task.project_id, task: task.id },
      body: {
        title: value.title,
        description: value.description,
        project_id: task.project_id,
      },
    })
    emit('update:isOpen', false)
    form.reset()
  },
})
</script>

<template>
  <Dialog :open="isOpen" @update:open="emit('update:isOpen', $event)">
    <form @submit.prevent="form.handleSubmit">
      <DialogContent class="sm:max-w-120 p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle>
            <div class="flex items-center gap-2">
              <ListCheck class="size-5" />
              <p>Upravit úkol</p>
            </div>
          </DialogTitle>
          <DialogDescription class="text-left">
            Zde můžete upravid existující úkol.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <form.Field name="title">
            <template #default="{ field }">
              <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                <FieldLabel :for="field.name">Název</FieldLabel>
                <Input
                  :id="field.name"
                  :name="field.name"
                  :model-value="field.state.value"
                  :aria-invalid="!field.state.meta.isValid"
                  required
                  @blur="field.handleBlur"
                  @input="field.handleChange($event.target.value)"
                />
                <FieldError
                  v-if="!field.state.meta.isValid && field.state.meta.isTouched"
                  :errors="field.state.meta.errors"
                />
              </Field>
            </template>
          </form.Field>
          <form.Field name="description">
            <template #default="{ field }">
              <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                <FieldLabel :for="field.name">Popis</FieldLabel>
                <Textarea
                  :id="field.name"
                  :name="field.name"
                  :model-value="field.state.value"
                  :aria-invalid="!field.state.meta.isValid"
                  required
                  @blur="field.handleBlur"
                  @input="field.handleChange($event.target.value)"
                />
                <FieldError
                  v-if="!field.state.meta.isValid && field.state.meta.isTouched"
                  :errors="field.state.meta.errors"
                />
              </Field>
            </template>
          </form.Field>
          <DialogFooter>
            <form.Subscribe>
              <template v-slot="{ canSubmit, isSubmitting, isPristine }">
                <div class="flex flex-row gap-4">
                  <DialogClose as-child>
                    <Button variant="outline"> Zrušit </Button>
                  </DialogClose>
                  <Button
                    type="submit"
                    @click="form.handleSubmit"
                    :disabled="!canSubmit || isPristine"
                    class="ml-auto md:ml-0"
                  >
                    <div v-if="isSubmitting" class="flex items-center gap-2">
                      <Spinner />
                      Upravit úkol
                    </div>
                    <div v-else class="w-full">Upravit úkol</div>
                  </Button>
                </div>
              </template>
            </form.Subscribe>
          </DialogFooter>
        </FieldGroup>
      </DialogContent>
    </form>
  </Dialog>
</template>
