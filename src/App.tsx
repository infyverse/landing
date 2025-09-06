import React from 'react'
import { FaGithub, FaXTwitter } from 'react-icons/fa6'
import './App.css'
import logo from './logo.svg'

const App = () => {
  const handleCardClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="app-container">
      <div className="app-content">
        <header
          className="header"
          onClick={() => handleCardClick('https://infyverse.space/i/home/')}
        >
          <div className="title-container">
            <img src={logo} className="logo" alt="logo" />
            <h1 className="title">Infyverse</h1>
          </div>
          <h2 className="subtitle">Harness the Infinite</h2>
          <div className="start-button">Start</div>
        </header>
        <main className="main-content">
          <div className="feature" onClick={() => handleCardClick('https://x.com/infyverse')}>
            <div className="feature-header">
              <h3>Phase 0</h3>
              <a href="https://x.com/infyverse" target="_blank" rel="noopener noreferrer">
                <FaXTwitter className="github-icon" />
              </a>
            </div>
            <p>
              Let's start with gaining independence over "Scrolling" & GenAI apps, bit by bit.
              #opensource #localapps
            </p>
          </div>
          <div className="feature" onClick={() => handleCardClick('https://github.com/infyverse')}>
            <div className="feature-header">
              <h3>Fully Open Source Forever</h3>
              <a
                href="https://github.com/infyverse/landing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="github-icon" />
              </a>
            </div>
            <p>
              Our commitment to transparency and collaboration is unwavering. Infyverse is open
              source, and always will be.
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
