
"use client"
import Link from 'next/link'


import Cv from './components/cv'
import Cv_container from './components/cv_container'
import Hero from './components/hero'
import Nav from './components/nav'
import { useState } from 'react'
import puter from '@heyputer/puter.js'
export default function Page_App() {


  return (
    <div className={`bg-gradient  hover:bg-gradient-hover min-h-screen  text-white  relative `} >




      <Nav></Nav>
      <Hero></Hero>
      <Cv_container></Cv_container>
    </div>
  )
}