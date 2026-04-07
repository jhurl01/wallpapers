'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      // Supabase sends a confirmation email by default.
      // If email confirmation is disabled in Supabase dashboard, redirect directly.
      setSuccess(true)
      setLoading(false)
      setTimeout(() => router.push('/login'), 3000)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-[#FAFAF9]">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold tracking-tight text-[#111111] mb-2">Check your email</h2>
          <p className="text-gray-500 text-sm">We sent a confirmation link. Redirecting to login…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-[#FAFAF9]">
      <div className="w-full max-w-sm">
        <h1 className="font-serif text-3xl font-bold text-center tracking-tight text-[#111111]">
          InvoiceFollowup
        </h1>
        <p className="text-center text-gray-500 text-sm mt-2 mb-10">Create your account</p>

        <form onSubmit={handleSubmit} className="border border-gray-200 rounded-md p-6 space-y-5 bg-white">
          {error && (
            <div className="border border-red-200 text-red-700 rounded-md px-4 py-3 text-sm bg-red-50">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm text-gray-600 mb-1.5" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1.5" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-1 focus:ring-black"
            />
            <p className="text-xs text-gray-400 mt-1.5">Minimum 8 characters</p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white rounded-md px-4 py-2 text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{' '}
          <Link href="/login" className="text-[#111111] underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
