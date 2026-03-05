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
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useForm } from '@tanstack/vue-form'
import { Textarea } from '@/components/ui/textarea'
import { z } from 'zod'
import { ref } from 'vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { Bell, Plus } from 'lucide-vue-next'
import { eventsIndexQueryKey, eventsStoreMutation } from '@/client/@tanstack/vue-query.gen'
import DatePicker from '@/components/DatePicker.vue'
import type { DateValue } from '@internationalized/date'
import TagSelector from '../TagSelector.vue'
import Spinner from '../ui/spinner/Spinner.vue'

const addReminderSchema = z.object({
  title: z.string().min(1, 'Název je povinný').max(64, 'Název může mít maximálně 64 znaků'),
  description: z.string().min(1, 'Popis je povinný').max(255, 'Popis může mít maximálně 256 znaků'),
  dueDate: z.any().refine((val) => val !== null && val !== undefined, 'Datum je povinné'),
  tagId: z.number().nullable(),
})

const queryClient = useQueryClient()

const addReminderMut = useMutation({
  ...eventsStoreMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: eventsIndexQueryKey() })
  },
})

const isOpen = ref(false)

const form = useForm({
  defaultValues: {
    title: '',
    description: '',
    dueDate: undefined as DateValue | undefined,
    tagId: null as number | null,
  },
  validators: {
    onSubmit: addReminderSchema,
  },
  onSubmit: async ({ value }) => {
    addReminderMut.mutate({
      body: {
        title: value.title,
        description: value.description,
        due_date: value.dueDate!.toString(),
        event_type: 'reminder',
        tag_id: value.tagId,
      },
    })
    isOpen.value = false
    form.reset()
  },
})
</script>

<template>
  <Dialog v-model:open="isOpen">
    <form @submit.prevent="form.handleSubmit">
      <DialogTrigger as-child>
        <Button size="lg" class="flex items-center">
          <Plus class="size-5 mr-0.5" /> Přidat událost
        </Button>
      </DialogTrigger>
      <DialogContent class="sm:max-w-120 p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle>
            <div class="flex items-center gap-2">
              <Bell class="size-5" />
              <p>Přidat událost</p>
            </div>
          </DialogTitle>
          <DialogDescription class="text-left">
            Zde můžete přidat novou událost.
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
                  placeholder="Vyberte datum události"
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
                  tags-type="reminder"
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
                      Přidat událost
                    </div>
                    <div v-else class="w-full">Přidat událost</div>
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
