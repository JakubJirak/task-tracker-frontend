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
import { z } from 'zod'
import ColorPicker from './ColorPicker.vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { tagsIndexQueryKey, tagsUpdateMutation } from '@/client/@tanstack/vue-query.gen'
import type { TagResource } from '@/client'
import { Tag } from 'lucide-vue-next'
import Spinner from '../ui/spinner/Spinner.vue'

const { isOpen, tag } = defineProps<{
  isOpen: boolean
  tag: TagResource
}>()

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
}>()

const editTagSchema = z.object({
  name: z.string().min(1, 'Jmeno je povinné').max(32, 'Jmeno může mít maximálně 32 znaků'),
  color: z.string().min(1, 'Barva je povinná').max(16, 'Barva může mít maximálně 16 znaků'),
})

const queryClient = useQueryClient()

const editTagMut = useMutation({
  ...tagsUpdateMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: tagsIndexQueryKey() })
  },
})

const form = useForm({
  defaultValues: {
    name: tag.name,
    color: tag.color,
  },
  validators: {
    onSubmit: editTagSchema,
  },
  onSubmit: async ({ value }) => {
    await editTagMut.mutateAsync({
      path: { tag: tag.id },
      body: {
        name: value.name,
        color: value.color,
        tags_type: tag.tags_type as 'school' | 'reminder' | 'project' | 'task',
      },
    })
    emit('update:isOpen', false)
    form.reset()
  },
})
</script>

<template>
  <Dialog :open="isOpen" @update:open="emit('update:isOpen', $event)">
    <DialogContent class="sm:max-w-120 p-4 sm:p-6 max-h-[90dvh] overflow-y-auto">
      <form @submit.prevent="form.handleSubmit">
        <DialogHeader>
          <DialogTitle>
            <div class="flex items-center gap-2 mb-3 md:mb-0">
              <Tag class="size-4.5" />
              <p>Upravit tag</p>
            </div>
          </DialogTitle>
          <DialogDescription class="text-left hidden md:block">
            Zde můžete upravit existující tag.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <form.Field name="name">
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
          <form.Field name="color">
            <template #default="{ field }">
              <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                <FieldLabel :for="field.name"> Barva </FieldLabel>
                <ColorPicker
                  :model-value="field.state.value"
                  @update:model-value="(val) => field.handleChange(val?.toString() ?? '')"
                  @blur="field.handleBlur"
                />
                <div
                  class="w-full h-8 rounded-lg"
                  :style="{ backgroundColor: field.state.value }"
                ></div>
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
                    class="ml-auto md:ml-0"
                    @click="form.handleSubmit"
                    :disabled="!canSubmit || isPristine"
                  >
                    <div v-if="isSubmitting" class="flex items-center gap-2">
                      <Spinner />
                      Upravit tag
                    </div>
                    <div v-else class="w-full">Upravit tag</div>
                  </Button>
                </div>
              </template>
            </form.Subscribe>
          </DialogFooter>
        </FieldGroup>
      </form>
    </DialogContent>
  </Dialog>
</template>
