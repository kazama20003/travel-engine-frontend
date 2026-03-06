"use client"

import type { ReactNode } from "react"
import { HomeHeader } from "@/components/home/HomeHeader"
import { HomeFooter } from "@/components/home/HomeFooter"
import { HomeLenisScroll } from "@/components/home/HomeLenisScroll"
interface HomeLayoutProps {
  children: ReactNode
}

export default function HomeLayout({ children }: HomeLayoutProps) {
  return (

     <main className="min-h-screen home-page-shell">
          <HomeLenisScroll />
          <div className="mx-auto w-full max-w-none px-[40px] pt-4 pb-8 sm:px-[52px] lg:px-[60px]">
                <HomeHeader />
        {children}
        <HomeFooter />

          </div>
        </main>

  )
}