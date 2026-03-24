import React from 'react'
import './App.css'

export default function App() {
  return (
    <div>
      <h1>Rashmi RJ</h1>
      <h2>College: KLS Gogte Institute of Technology</h2>
      <h2>Branch: Computer Science nd Engineering</h2>
      <h2>Skills</h2>
      <ul>
        <li>Java</li>
        <li>C</li>
        <li>Html</li>
        <li>Css</li>
        <li>JS</li>
      </ul>
      <h2>Projects</h2>
      <div className="box">
        <div className="box1">Project1
          <p>Currency Converter</p>
        </div>
        <div className="box1">Project1
          <p>Pet Adoption webapp</p>
        </div>
        <div className="box1">Project1
          <p>ProjectSentinel</p>
        </div>
      </div>
    </div>
  )
}
