<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { ref } from 'vue'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import z from 'zod'
import { useForm } from '@tanstack/vue-form'
import axios from 'axios'
import axiosClient from '@/axios'
import { useRouter } from 'vue-router'
import Spinner from '../ui/spinner/Spinner.vue'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()

const url = import.meta.env.VITE_PUBLIC_SERVER_URL
const router = useRouter()
const serverErrors = ref<Record<string, string[]>>({})

// Individual field schemas
const emailSchema = z
  .email('Neplatná emailová adresa')
  .max(255, 'Email musí být maximálně 255 znaků dlouhý')
const passwordSchema = z
  .string()
  .min(8, 'Heslo musí být alespoň 8 znaků dlouhé')
  .max(128, 'Heslo musí být maximálně 128 znaků dlouhé')

// Form-level schema
const formSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

const form = useForm({
  defaultValues: {
    email: '',
    password: '',
  },
  validators: {
    onSubmit: formSchema,
  },
  onSubmit: async (values) => {
    serverErrors.value = {}
    try {
      await axiosClient.get(`${url}/sanctum/csrf-cookie`)
      await axiosClient.post(`${url}/api/login`, {
        email: values.value.email,
        password: values.value.password,
      })
      router.push({ name: 'dashboard' })
      form.reset()
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data?.errors) {
        serverErrors.value = error.response.data.errors as Record<string, string[]>
      }
    }
  },
})

function handleForm() {
  console.log('Submitting form...')
  form.handleSubmit()
}
</script>

<template>
  <div :class="cn('flex flex-col gap-6', props.class)">
    <Card>
      <CardHeader>
        <CardTitle>Přihlásit se</CardTitle>
        <CardDescription> Zadejte email a heslo pro přihlášení k účtu. </CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="handleForm">
          <FieldGroup>
            <form.Field name="email">
              <template #default="{ field }">
                <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                  <FieldLabel :for="field.name"> Email </FieldLabel>
                  <Input
                    :id="field.name"
                    :name="field.name"
                    :model-value="field.state.value"
                    :aria-invalid="!field.state.meta.isValid"
                    placeholder="honza@example.com"
                    required
                    autocomplete="email"
                    @blur="field.handleBlur"
                    @input="field.handleChange($event.target.value)"
                  />
                  <FieldError
                    v-if="!field.state.meta.isValid && field.state.meta.isTouched"
                    :errors="field.state.meta.errors"
                  />
                  <FieldError
                    v-if="serverErrors['email']?.length"
                    :errors="serverErrors['email']"
                  />
                </Field>
              </template>
            </form.Field>

            <form.Field name="password">
              <template #default="{ field }">
                <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                  <div class="flex items-center">
                    <FieldLabel :for="field.name"> Heslo </FieldLabel>
                  </div>
                  <Input
                    :id="field.name"
                    :name="field.name"
                    :model-value="field.state.value"
                    :aria-invalid="!field.state.meta.isValid"
                    type="password"
                    required
                    autocomplete="current-password"
                    @blur="field.handleBlur"
                    @input="field.handleChange($event.target.value)"
                  />
                  <FieldError
                    v-if="!field.state.meta.isValid && field.state.meta.isTouched"
                    :errors="field.state.meta.errors"
                  />
                  <FieldError
                    v-if="serverErrors['password']?.length"
                    :errors="serverErrors['password']"
                  />
                </Field>
              </template>
            </form.Field>

            <form.Subscribe>
              <template v-slot="{ canSubmit, isSubmitting, isPristine }">
                <Field>
                  <Button type="submit" :disabled="!canSubmit || isPristine">
                    <div v-if="isSubmitting" class="flex items-center gap-2">
                      <Spinner />
                      Přihlásit se
                    </div>
                    <div v-else>Přihlásit se</div>
                  </Button>
                  <FieldDescription class="text-center">
                    Namáte účet?
                    <RouterLink :to="{ name: 'register' }" class="underline">
                      Zaregistrujte se!
                    </RouterLink>
                  </FieldDescription>
                </Field>
              </template>
            </form.Subscribe>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
