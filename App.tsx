import React from 'react'
import { SelectionProvider } from './contexts/SelectionContext'
import CourseSelectionPage from './pages/CourseSelectionPage'
import SchedulerPage from './pages/SchedulerPage'

export default function App() {
  return (
    <SelectionProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <header className="p-4 bg-white border-b shadow-sm">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <h1 className="text-xl font-semibold">Course Scheduler</h1>
            <nav className="space-x-2">
              <a href="#selection" className="text-sm">Selection</a>
              <a href="#scheduler" className="text-sm">Scheduler</a>
            </nav>
          </div>
        </header>
        <main className="max-w-4xl mx-auto p-4 space-y-6">
          <section id="selection"><CourseSelectionPage /></section>
          <section id="scheduler"><SchedulerPage /></section>
        </main>
      </div>
    </SelectionProvider>
  )
}
