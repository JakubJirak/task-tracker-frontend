<script setup lang="ts">
import axiosClient from '@/axios'
import axios from 'axios'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldError } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useForm } from '@tanstack/vue-form'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import z from 'zod'
import Spinner from '../ui/spinner/Spinner.vue'

const url = import.meta.env.VITE_PUBLIC_SERVER_URL

const nameSchema = z
  .string()
  .min(1, 'Jmeno je povinné')
  .max(255, 'Jméno musí být maximálně 255 znaků dlouhé')
const emailSchema = z
  .email('Neplatná emailová adresa')
  .max(255, 'Email musí být maximálně 255 znaků dlouhý')
const passwordSchema = z
  .string()
  .min(12, 'Heslo musí být alespoň 12 znaků dlouhé')
  .max(128, 'Heslo musí být maximálně 128 znaků dlouhé')
const confirmPasswordSchema = z.string().min(1, 'Potvrzení hesla je povinné')

const router = useRouter()
const serverErrors = ref<Record<string, string[]>>({})

const formSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Hesla se neshodují',
    path: ['confirmPassword'],
  })

const form = useForm({
  defaultValues: {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  },
  validators: {
    onSubmit: formSchema,
  },
  onSubmit: async (values) => {
    serverErrors.value = {}
    try {
      await axiosClient.get(`${url}/sanctum/csrf-cookie`)
      await axiosClient.post(`${url}/api/register`, {
        name: values.value.name,
        email: values.value.email,
        password: values.value.password,
        password_confirmation: values.value.confirmPassword,
      })
      router.push({ name: 'login' })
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
  <Card>
    <CardHeader>
      <CardTitle>Vytvořit účet</CardTitle>
      <CardDescription> Zadejde informace pro vytvoření účtu. </CardDescription>
    </CardHeader>
    <CardContent>
      <form @submit.prevent="handleForm">
        <FieldGroup>
          <form.Field name="name">
            <template #default="{ field }">
              <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                <FieldLabel :for="field.name"> Jméno </FieldLabel>
                <Input
                  :id="field.name"
                  :name="field.name"
                  :model-value="field.state.value"
                  :aria-invalid="!field.state.meta.isValid"
                  placeholder="Honza"
                  autocomplete="off"
                  @blur="field.handleBlur"
                  @input="field.handleChange($event.target.value)"
                />
                <FieldError
                  v-if="!field.state.meta.isValid && field.state.meta.isTouched"
                  :errors="field.state.meta.errors"
                />
                <FieldError v-if="serverErrors['name']?.length" :errors="serverErrors['name']" />
              </Field>
            </template>
          </form.Field>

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
                  type="email"
                  autocomplete="off"
                  @blur="field.handleBlur"
                  @input="field.handleChange($event.target.value)"
                />
                <FieldError
                  v-if="!field.state.meta.isValid && field.state.meta.isTouched"
                  :errors="field.state.meta.errors"
                />
                <FieldError v-if="serverErrors['email']?.length" :errors="serverErrors['email']" />
              </Field>
            </template>
          </form.Field>

          <form.Field name="password">
            <template #default="{ field }">
              <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                <FieldLabel :for="field.name"> Heslo </FieldLabel>
                <Input
                  :id="field.name"
                  :name="field.name"
                  :model-value="field.state.value"
                  :aria-invalid="!field.state.meta.isValid"
                  autocomplete="off"
                  type="password"
                  @blur="field.handleBlur"
                  @input="field.handleChange($event.target.value)"
                />
                <FieldDescription>Musí být alespoň 12 znaků dlouhé.</FieldDescription>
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

          <form.Field
            name="confirmPassword"
            :validators="{
              onChange: confirmPasswordSchema,
            }"
          >
            <template #default="{ field }">
              <Field :data-invalid="!field.state.meta.isValid && field.state.meta.isTouched">
                <FieldLabel :for="field.name"> Potvrzení hesla </FieldLabel>
                <Input
                  :id="field.name"
                  :name="field.name"
                  :model-value="field.state.value"
                  :aria-invalid="!field.state.meta.isValid"
                  type="password"
                  autocomplete="off"
                  @blur="field.handleBlur"
                  @input="field.handleChange($event.target.value)"
                />

                <FieldError
                  v-if="!field.state.meta.isValid && field.state.meta.isTouched"
                  :errors="field.state.meta.errors"
                />
                <FieldError
                  v-if="serverErrors['password_confirmation']?.length"
                  :errors="serverErrors['password_confirmation']"
                />
              </Field>
            </template>
          </form.Field>
          <form.Subscribe>
            <template v-slot="{ canSubmit, isSubmitting, isPristine }">
              <FieldGroup>
                <Field>
                  <Button type="submit" :disabled="!canSubmit || isPristine">
                    <div v-if="isSubmitting" class="flex items-center gap-2">
                      <Spinner />
                      Vytvořit účet
                    </div>
                    <div v-else>Vytvořit účet</div>
                  </Button>

                  <FieldDescription class="px-6 text-center">
                    Už máte účet?
                    <RouterLink :to="{ name: 'login' }" class="underline">
                      Přihlašte se!
                    </RouterLink>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </template>
          </form.Subscribe>
        </FieldGroup>
      </form>
    </CardContent>
  </Card>
</template>
