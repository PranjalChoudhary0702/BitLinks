import Image from "next/image";
import Navber from "./Components/Navber";
import './globals.css'
import Login from "./Components/Login";
export default function Home() {
  return <>
 
<div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-32 h-72 w-72 rounded-full bg-purple-400/30 blur-[100px] sm:h-96 sm:w-96" />

        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-blue-400/30 blur-[100px] sm:h-[500px] sm:w-[500px]" />
      </div>
 

      {/* Main section */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center gap-10 px-5 py-10 md:flex-row md:gap-8 lg:gap-12 lg:px-12">

        {/* Left section */}
        <div className="flex w-full flex-[0.9] flex-col items-center justify-center text-center">

          <img
            className="h-auto w-48 object-contain drop-shadow-xl sm:w-64 md:w-[75%] lg:max-w-lg"
            src="/BitLogo.png"
            alt="BitLinks Logo"
          />

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
            Welcome to <span className="text-purple-600">BitLinks</span>
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Make your long URLs short, memorable and easy to share.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs font-medium text-purple-700 sm:text-sm">
            <span className="rounded-full border border-purple-200 bg-white/60 px-4 py-2">
              ✨ Custom Links
            </span>

            <span className="rounded-full border border-purple-200 bg-white/60 px-4 py-2">
              🔗 Easy Sharing
            </span>
          </div>

        </div>

        {/* Right section - Login */}
        <div className="flex w-full flex-[1.1] items-center justify-center">

          <div className="w-full max-w-xl rounded-3xl border border-white/80 bg-white/70 p-6 shadow-2xl shadow-purple-300/30 backdrop-blur-xl sm:p-10">

            <Login />

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-500">
        © 2026 BitLinks. All rights reserved.
      </footer>

    </div>

  </>
}
