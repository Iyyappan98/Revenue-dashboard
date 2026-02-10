import React, { useEffect, useState } from 'react'
import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import Dashboard from './components/Dashboard/Dashboard';

const App = () => {
  const [sideBarCollapsed, setSideBarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false)

useEffect(() => {
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme === "dark") {
    setDarkMode(true)
  }
}, [])

  useEffect(() => {
    const html = document.documentElement

    if (darkMode) {
      html.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      html.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500'>
      <div className="flex h-screen overflow-hidden">
        <Sidebar collapsed={sideBarCollapsed} onToggle={()=>setSideBarCollapsed(!sideBarCollapsed)} currentPage={currentPage} onPageChange={setCurrentPage}/>
        <div className='flex-1 flex flex-col overflow-hidden'>
           <Header sideBarCollapsed={sideBarCollapsed} onToggleSidebar={()=>setSideBarCollapsed(!sideBarCollapsed)} darkMode={darkMode} setDarkMode={setDarkMode}/>
            
            <main className='flex-1 overflow-y-auto bg-transparent'>
              <div className="p-6 space-y-6">
                {currentPage === "dashboard" && <Dashboard />}
              </div>
            </main>
        </div>
      </div>
    </div>
  )
}

export default App
