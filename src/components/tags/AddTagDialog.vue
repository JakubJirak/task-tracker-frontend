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
import { z } from 'zod'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ref } from 'vue'
import ColorPicker from './ColorPicker.vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { tagsIndexQueryKey, tagsStoreMutation } from '@/client/@tanstack/vue-query.gen'
import { Plus, Tag } from 'lucide-vue-next'
import Spinner from '../ui/spinner/Spinner.vue'

const addTagSchema = z.object({
  name: z.string().min(1, 'Jmeno je povinné').max(32, 'Jmeno může mít maximálně 32 znaků'),
  color: z.string().min(1, 'Barva je povinná').max(16, 'Barva může mít maximálně 16 znaků'),
  type: z.literal(['school', 'reminder', 'project', 'task'], 'Typ tagu je povinný'),
})

const queryClient = useQueryClient()

const addTagMut = useMutation({
  ...tagsStoreMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: tagsIndexQueryKey() })
  },
})

const isOpen = ref(false)

const form = useForm({
  defaultValues: {
    name: '',
    color: '#000000FF',
    type: '',
  },
  validators: {
    onSubmit: addTagSchema,
  },
  onSubmit: async ({ value }) => {
    await addTagMut.mutateAsync({
      body: {
        name: value.name,
        color: value.color,
        tags_type: value.type as 'school' | 'reminder' | 'project' | 'task',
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
          <Plus class="size-5 mr-0.5" /> Přidat tag
        </Button>
      </DialogTrigger>
      <DialogContent class="sm:max-w-120 p-4 sm:p-6 max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            <div class="flex items-center gap-2">
              <Tag class="size-4.5" />
              <p>Přidat tag</p>
            </div>
          </DialogTitle>
          <DialogDescription class="text-left hidden md:block">
            Zde si můžete přidat tagy pro různé události a projekty.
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
          <form.Field v-slot="{ field }" name="type">
            <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
              <FieldLabel :for="field.name"> Typ tagu </FieldLabel>
              <Select
                :name="field.name"
                v-model="field.state.value"
                :aria-invalid="!field.state.meta.isValid"
                @update:model-value="(value) => field.handleChange(value as string)"
                @blur="field.handleBlur"
              >
                <SelectTrigger :id="field.name">
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="project"> Projekt </SelectItem>
                  <SelectItem value="task"> Úkol </SelectItem>
                  <SelectItem value="reminder"> Událost </SelectItem>
                  <SelectItem value="school"> Škola </SelectItem>
                </SelectContent>
              </Select>
              <FieldError
                v-if="!field.state.meta.isValid && field.state.meta.isTouched"
                :errors="field.state.meta.errors"
              />
            </Field>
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
                      Přidat tag
                    </div>
                    <div v-else class="w-full">Přidat tag</div>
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
