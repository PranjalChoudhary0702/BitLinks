"use client"
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react'
import { useState } from 'react';
import Link from 'next/link';
 import { useSession } from 'next-auth/react';
 
import { redirect } from 'next/navigation';
const handleChange = (e) => {

}
 export default function Shortener() {
    const {data : session , status} = useSession();
   const router = useRouter();

useEffect(() => {
    if (status === "unauthenticated") {
        router.push("/");
    }
}, [status, router]);
     
    const [url, setUrl] = useState("");
    const [shorturl, setShorturl] = useState("");
    const [shortgen, setShortgen] = useState([]);
 
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("url", url);
        formData.append("shorturl", shorturl);
       
        const response = await fetch("/api/url", {
            method: "POST",
            body: formData
        })

        const data = await response.json();
        if (data.success) {
            alert("saved")
            geturl();
        } else {
            alert("already")
        }
    }
    const geturl = async () => {
        const response = await fetch("/api/url")
        const data = await response.json()
        console.log(data)
        setShortgen(data.body)

    }
    useEffect(() => {

        geturl();

    }, []
    )
    return <>
 
<main className="relative isolate min-h-screen overflow-hidden bg-slate-50 px-4 py-12">

  {/* Background decoration */}
  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-purple-400/30 blur-[110px]" />
    <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-blue-400/20 blur-[110px]" />
  </div>

  {/* Heading */}
  <div className="mx-auto mb-10 max-w-3xl text-center">
    <span className="mb-4 inline-block rounded-full border border-purple-200 bg-purple-100/70 px-4 py-1.5 text-sm font-semibold text-purple-700">
      ✨ Simple. Fast. Custom.
    </span>

    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
      URL <span className="text-purple-600">Shortener</span>
    </h1>

    <p className="mt-4 text-base text-slate-600 sm:text-lg">
      Shorten, customise and track your links.
    </p>
  </div>

  {/* Main Card */}
  <div className="mx-auto w-full max-w-2xl rounded-3xl border border-white/80 bg-white/75 p-5 shadow-2xl shadow-purple-200/50 backdrop-blur-xl sm:p-9">

    <div className="mb-7">
      <h2 className="text-xl font-bold text-slate-800">
        Create your short link
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Enter your original URL and choose a custom alias.
      </p>
    </div>

    <form onSubmit={(e) => handleSubmit(e)}>
      <div className="flex flex-col gap-5">

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Original URL
          </label>
          <input
            type="text"
            name="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
            placeholder="https://example.com"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Custom short URL
          </label>
          <input
            type="text"
            name="shorturl"
            value={shorturl}
            onChange={(e) => setShorturl(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
            placeholder="my-link"
          />
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:from-purple-700 hover:to-blue-700 active:translate-y-0"
        >
          Generate Short URL →
        </button>

      </div>
    </form>

    {/* Generated URLs */}
    <div className="mt-9">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-bold text-slate-800">
          Your Shortened URLs
        </h2>
        <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
          {shortgen?.length || 0} Links
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {shortgen && shortgen.map((items) => (
          <div
            key={items.shorturl}
            className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/80 p-4 transition hover:border-purple-300 hover:shadow-md"
          >
            <div className="min-w-0">
              <p className="mb-1 text-xs font-medium text-slate-400">
                SHORT LINK
              </p>

              <a
                href={`${process.env.NEXT_PUBLIC_DOMAIN}/${items.shorturl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all font-semibold text-purple-600 hover:text-blue-600"
              >
                {process.env.NEXT_PUBLIC_DOMAIN}/{items.shorturl}
              </a>
            </div>

            <span className="shrink-0 text-xl text-purple-500">
              ↗
            </span>
          </div>
        ))}
      </div>
    </div>

  </div>

  <p className="mt-8 text-center text-sm text-slate-500">
    Made with care · BitLinks
  </p>

</main>
 
    </>
}

 
