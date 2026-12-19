"use client"
import React, { useState } from 'react'
import { signIn , signOut } from 'next-auth/react'
const Login = () => {
  const [username , setUsername] = useState("")
  const [email , setEmail] = useState("")
  const [password , setPassword] = useState("")
  const handlesubmit = (e) => {
  e.preventDefault();
  const formdata = new FormData();
  formdata.append("username"  , username);
  formdata.append("email"  , email);
  formdata.append("password"  , password);
  console.log(formdata.get("username"))
 }

    return <>
<div className="w-full">

  {/* Heading */}
  <div className="mb-8 text-center sm:text-left">
    <span className="mb-3 inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
      Welcome aboard ✨
    </span>

    <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
      Welcome to <span className="text-purple-600">BitLinks!</span>
    </h1>

    <p className="mt-2 text-sm leading-relaxed text-slate-500">
      Create your account and start shortening your links.
    </p>
  </div>

  {/* Signup Form */}
  <form onSubmit={(e) => handlesubmit(e)}>
    <div className="flex w-full flex-col gap-4">

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Username
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
          placeholder="Enter your username"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Email address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
          placeholder="Enter your password"
        />
      </div>

      <button
        type="submit"
        className="mt-2 w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:from-purple-700 hover:to-blue-700 active:translate-y-0"
      >
        Create Account →
      </button>

      {/* Divider */}
      <div className="my-2 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium text-slate-400">
          OR CONTINUE WITH
        </span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      {/* Google Login */}
      <button
        type="button"
        onClick={() => signIn("google", { callbackUrl: "/shortener" })}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-purple-300 hover:bg-purple-50"
      >
        <svg viewBox="0 0 48 48" className="h-5 w-5">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.9 46.98 31.82 46.98 24.55z"/>
          <path fill="#FBBC05" d="M10.54 28.59A14.4 14.4 0 0 1 9.5 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.98-6.19z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
        </svg>

        Continue with Google
      </button>

    </div>
  </form>

  <p className="mt-6 text-center text-xs text-slate-400">
    By continuing, you agree to our Terms and Privacy Policy.
  </p>

</div>
</>
}

export default Login
