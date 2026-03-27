import { useForm } from '@tanstack/react-form'
import { signupFormSchema } from './signupFormSchema'
import TextField from '../../../components/form/TextField'
import { useAuthStore } from '../../../stores/authStore'
import { signup } from '../../../api/services/authService'

function SignUpForm() {
  const setAuth = useAuthStore((state) => state.setAuth)

  const { Field, handleSubmit} = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: signupFormSchema,
      onBlur: signupFormSchema
    },
    onSubmit: async ({ value }) => {
      const response = await signup(value);
      setAuth(
        {id: response.id, name:response.name, email: response.email},
        response.token
      );
      // Navigate somewhere else
    },
  })

  return (
    <div className='form'>
        <p className='signup-form-title'>Register now!</p>

        <form 
          className='form-container'
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleSubmit();
          }}
        >
          <Field name="name">
            {(field) => (
              <TextField 
                field={field} 
                type='text' 
                placeholder='Jane'
              />
            )} 
          </Field>
          <Field name="email">
            {(field) => (
              <TextField 
                field={field} 
                type='email' 
                placeholder='Jane@email.com'
              />
            )} 
          </Field>
          <Field name="password">
            {(field) => (
              <TextField 
                field={field} 
                type='password' 
                placeholder='Pasword'
              />
            )} 
          </Field>
          <Field name="confirmPassword">
            {(field) => (
              <TextField 
                field={field} 
                type='password' 
                placeholder='Confirm password'
              />
            )} 
          </Field>
          <button className='button login-button' type='submit'>
            Sign up
          </button>
        </form>
    </div>
  )
}

export default SignUpForm