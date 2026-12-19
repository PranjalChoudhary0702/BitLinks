 "use client"
import React from 'react'
import Shortener from '../shortener/page'
 
import Link from 'next/link'
 
import { signOut } from 'next-auth/react'
import { useSession } from 'next-auth/react'
const Navber =   () => {
    const {data : session , status} = useSession();
  return (
   <>
  <nav className="relative z-20 flex h-16 w-full items-center border-b border-purple-300/40  justify-between   bg-[#E9D5FF]/80 px-5 shadow-sm backdrop-blur-xl sm:px-10 lg:px-20">

    {/* Logo */}
    <Link href="/" className="group">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 transition">
        Bit<span className="text-purple-600">Links</span>
        <span className="text-blue-500">.</span>
      </h1>
    </Link>

    {/* Navigation links */}
    <div className="flex items-center gap-5 sm:gap-8">

      <ul className="flex items-center gap-5 text-sm font-medium text-slate-600 sm:gap-8">

        <li className="cursor-pointer transition hover:text-purple-600">
          About
        </li>

        <li className="cursor-pointer transition hover:text-purple-600">
          Contact Us
        </li>

        <li className="cursor-pointer transition hover:text-purple-600">
          Support
        </li>

      </ul>

      {/* Logout */}
      {session && (
        <button
          onClick={() => signOut()}
          className="rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-purple-200 transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
        >
          Logout
        </button>
      )}

    </div>

  </nav>
</>
  )
}

export default Navber
