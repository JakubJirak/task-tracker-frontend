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
import { projectsShowQueryKey, projectsUpdateMutation } from '@/client/@tanstack/vue-query.gen'
import type { ProjectResource } from '@/client/types.gen'
import TagSelector from '../../TagSelector.vue'
import { useRoute } from 'vue-router'
import { Layers } from 'lucide-vue-next'
import Spinner from '@/components/ui/spinner/Spinner.vue'

const editProjectSchema = z.object({
  title: z.string().min(1, 'Název je povinný').max(64, 'Název může mít maximálně 64 znaků'),
  description: z.string().min(1, 'Popis je povinný').max(255, 'Popis může mít maximálně 256 znaků'),
  tagId: z.number().nullable(),
})

const { project, isOpen } = defineProps<{
  isOpen: boolean
  project: ProjectResource
}>()

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
}>()

const queryClient = useQueryClient()
const route = useRoute()
const projectId = Number(route.params.id)

const editProjectMut = useMutation({
  ...projectsUpdateMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: projectId } }),
    })
  },
})

const form = useForm({
  defaultValues: {
    title: project.title || '',
    description: project.description || '',
    tagId: project.tag?.id || null,
  },
  validators: {
    onSubmit: editProjectSchema,
  },
  onSubmit: async ({ value }) => {
    editProjectMut.mutate({
      path: { project: project.id },
      body: {
        title: value.title,
        description: value.description,
        tag_id: value.tagId,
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
              <Layers class="size-5" />
              <p>Upravit podprojekt</p>
            </div>
          </DialogTitle>
          <DialogDescription class="text-left">
            Zde můžete upravid existující podprojekt.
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
          <form.Field name="tagId">
            <template #default="{ field }">
              <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                <FieldLabel :for="field.name">Štítek</FieldLabel>
                <TagSelector
                  tags-type="project"
                  :model-value="field.state.value"
                  @update:model-value="field.handleChange($event)"
                  @blur="field.handleBlur"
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
                      Upravit podprojekt
                    </div>
                    <div v-else class="w-full">Upravit podprojekt</div>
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
