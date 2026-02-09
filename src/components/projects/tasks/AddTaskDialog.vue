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
import { ListCheck, Plus } from 'lucide-vue-next'
import { projectsShowQueryKey, projectsTasksStoreMutation } from '@/client/@tanstack/vue-query.gen'
import { useRoute } from 'vue-router'
import Spinner from '@/components/ui/spinner/Spinner.vue'

const addSchoolSchema = z.object({
  title: z.string().min(1, 'Název je povinný').max(64, 'Název může mít maximálně 64 znaků'),
  description: z.string().min(1, 'Popis je povinný').max(255, 'Popis může mít maximálně 256 znaků'),
})

const route = useRoute()
const projectId = Number(route.params.id)

const queryClient = useQueryClient()

const addTaskMut = useMutation({
  ...projectsTasksStoreMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: projectId } }),
    })
  },
})

const isOpen = ref(false)

const form = useForm({
  defaultValues: {
    title: '',
    description: '',
  },
  validators: {
    onSubmit: addSchoolSchema,
  },
  onSubmit: async ({ value }) => {
    addTaskMut.mutate({
      path: { project: projectId },
      body: {
        title: value.title,
        description: value.description,
        project_id: projectId,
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
        <Button size="lg" variant="second" class="flex items-center">
          <Plus class="size-4.5 mr-0.5" /> Přidat úkol
        </Button>
      </DialogTrigger>
      <DialogContent class="sm:max-w-120">
        <DialogHeader>
          <DialogTitle>
            <div class="flex items-center gap-2">
              <ListCheck class="size-5" />
              <p>Přidat úkol</p>
            </div>
          </DialogTitle>
          <DialogDescription> Zde můžete přidat nový úkol. </DialogDescription>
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
                  >
                    <div v-if="isSubmitting" class="flex items-center gap-2">
                      <Spinner />
                      Přidat úkol
                    </div>
                    <div v-else class="w-full">Přidat úkol</div>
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
