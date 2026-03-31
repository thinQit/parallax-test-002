"use client";

import Link from 'next/link'
import { Instagram, Linkedin, Dribbble } from 'lucide-react'

interface FooterProps {
  brand?: string
  email?: string
}

export default function Footer({
  brand = 'Lumina Studios',
  email = 'hello@luminastudios.co',
}: Partial<FooterProps>) {
  return (
    <footer className="border-t border-white/10 py-14">
      <div className="grid gap-10 md:grid-cols-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{brand}</h3>
          <p className="mt-3 text-sm text-zinc-400">Creative design agency crafting cinematic digital experiences.</p>
        </div>
        <div>
          <h4 className="font-medium text-zinc-100">Pages</h4>
          <div className="mt-3 space-y-2 text-sm text-zinc-400">
            <Link href="#projects" className="block hover:text-fuchsia-300">Projects</Link>
            <Link href="#services" className="block hover:text-fuchsia-300">Services</Link>
            <Link href="#team" className="block hover:text-fuchsia-300">Team</Link>
          </div>
        </div>
        <div>
          <h4 className="font-medium text-zinc-100">Contact</h4>
          <p className="mt-3 text-sm text-zinc-400">{email}</p>
          <p className="text-sm text-zinc-400">Brooklyn, New York</p>
        </div>
        <div>
          <h4 className="font-medium text-zinc-100">Social</h4>
          <div className="mt-3 flex gap-3">
            <a className="rounded-md border border-white/15 p-2 text-zinc-300 hover:text-fuchsia-300" href="#"><Instagram className="h-4 w-4" /></a>
            <a className="rounded-md border border-white/15 p-2 text-zinc-300 hover:text-fuchsia-300" href="#"><Linkedin className="h-4 w-4" /></a>
            <a className="rounded-md border border-white/15 p-2 text-zinc-300 hover:text-fuchsia-300" href="#"><Dribbble className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-xs text-zinc-500">
        © {new Date().getFullYear()} {brand}. All rights reserved.
      </div>
    </footer>
  )
}
