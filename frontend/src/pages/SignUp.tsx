import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout'
import { Alert, Button, Field } from '../components/ui'
import { signUp } from '../lib/api'
import { useAuth } from '../lib/auth-context'

export function SignUp() {
  const navigate = useNavigate()
  const { signedIn } = useAuth()
  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await signUp({ userName, email, password })
      if (!data.token) {
        throw new Error(data.message || 'Sign up failed')
      }
      signedIn(data.token)
      navigate('/dashboard', { replace: true })
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Sign up failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start building your second brain in under a minute."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/signin" className="font-semibold text-brand-300 hover:text-brand-200">
            Sign in
          </Link>
        </>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Field
          label="Username"
          autoComplete="username"
          placeholder="arav"
          minLength={3}
          maxLength={49}
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          required
        />
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <Field
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 4 characters"
          minLength={4}
          maxLength={50}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {error && <Alert tone="error">{error}</Alert>}
        <Button type="submit" className="w-full" loading={loading}>
          Create account
        </Button>
      </form>
    </AuthLayout>
  )
}
