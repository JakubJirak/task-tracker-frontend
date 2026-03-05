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
import { tasksIndexQueryKey, tasksUpdateMutation } from '@/client/@tanstack/vue-query.gen'
import DatePicker from '@/components/DatePicker.vue'
import type { DateValue } from '@internationalized/date'
import { parseAbsolute, toCalendarDate } from '@internationalized/date'
import type { TaskResource } from '@/client/types.gen'
import TagSelector from '../TagSelector.vue'
import { ListCheck } from 'lucide-vue-next'
import Spinner from '../ui/spinner/Spinner.vue'

const editTaskSchema = z.object({
  title: z.string().min(1, 'Název je povinný').max(64, 'Název může mít maximálně 64 znaků'),
  description: z.string().min(1, 'Popis je povinný').max(255, 'Popis může mít maximálně 256 znaků'),
  dueDate: z.any(),
  tagId: z.number().nullable(),
})

const { task, isOpen } = defineProps<{
  isOpen: boolean
  task: TaskResource
}>()

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
}>()

const queryClient = useQueryClient()

const editTaskMut = useMutation({
  ...tasksUpdateMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: tasksIndexQueryKey() })
  },
})

const form = useForm({
  defaultValues: {
    title: task.title || '',
    description: task.description || '',
    dueDate:
      task.due_date !== undefined && task.due_date !== null
        ? (parseAbsolute(task.due_date, 'Europe/Prague') as DateValue | undefined)
        : undefined,
    tagId: task.tag?.id || null,
  },
  validators: {
    onSubmit: editTaskSchema,
  },
  onSubmit: async ({ value }) => {
    const dateStr = value.dueDate !== undefined ? toCalendarDate(value.dueDate).toString() : null
    editTaskMut.mutate({
      path: { task: task.id },
      body: {
        title: value.title,
        description: value.description,
        due_date: dateStr,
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
              <ListCheck class="size-5" />
              <p>Upravit úkol</p>
            </div>
          </DialogTitle>
          <DialogDescription class="text-left">
            Zde můžete upravit existující úkol.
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
          <form.Field name="dueDate">
            <template #default="{ field }">
              <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                <FieldLabel :for="field.name">Datum</FieldLabel>
                <DatePicker
                  :model-value="field.state.value"
                  placeholder="Vyberte datum odevzdání"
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
          <form.Field name="tagId">
            <template #default="{ field }">
              <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                <FieldLabel :for="field.name">Tag</FieldLabel>
                <TagSelector
                  tags-type="task"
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
