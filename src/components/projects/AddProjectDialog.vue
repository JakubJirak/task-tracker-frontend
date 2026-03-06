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
import { Folder, Plus } from 'lucide-vue-next'
import { projectsIndexQueryKey, projectsStoreMutation } from '@/client/@tanstack/vue-query.gen'
import TagSelector from '../TagSelector.vue'
import Spinner from '../ui/spinner/Spinner.vue'

const addProjectSchema = z.object({
  title: z.string().min(1, 'Název je povinný').max(64, 'Název může mít maximálně 64 znaků'),
  description: z.string().min(1, 'Popis je povinný').max(255, 'Popis může mít maximálně 256 znaků'),
  tagId: z.number().nullable(),
})

const queryClient = useQueryClient()

const addProjectMut = useMutation({
  ...projectsStoreMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: projectsIndexQueryKey() })
  },
})

const isOpen = ref(false)

const form = useForm({
  defaultValues: {
    title: '',
    description: '',
    tagId: null as number | null,
  },
  validators: {
    onSubmit: addProjectSchema,
  },
  onSubmit: async ({ value }) => {
    addProjectMut.mutate({
      body: {
        title: value.title,
        description: value.description,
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
          <Plus class="size-5 mr-0.5" /> Přidat projekt
        </Button>
      </DialogTrigger>
      <DialogContent class="sm:max-w-120 p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle>
            <div class="flex items-center gap-2">
              <Folder class="size-5" />
              <p>Přidat projekt</p>
            </div>
          </DialogTitle>
          <DialogDescription class="text-left"> Zde můžete přidat nový projekt. </DialogDescription>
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
                      Přidat projekt
                    </div>
                    <div v-else class="w-full">Přidat projekt</div>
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
