import React from 'react'
import MoodSelector from './components/MoodSelector'
import { ThemeProvider } from './components/context/ThemeContext'
import { LanguageProvider } from './components/context/LanguageContext'
import Home from './components/context/Home'
const App = () => {
  return (
    <><div className='cursor-pointer'>
    <MoodSelector/>
    
    
    
    </div>
    <div >
      <ThemeProvider>
      <LanguageProvider>
        <Home />
      </LanguageProvider>
    </ThemeProvider>
    </div>
    </>
  )
}

export default App