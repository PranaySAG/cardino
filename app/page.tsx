import Navbar from '@/components/Navbar'
import React from 'react'

function page() {
  return (
    <div>
      <Navbar />
      <main className="pt-20">
        <h1 className="text-center text-3xl font-bold mt-10">Welcome to Cardino</h1>
        <p className="text-center text-gray-600 mt-4">love card 🫦</p>
      </main>
    </div>
  )
}

export default page
