import React, { useEffect, useRef } from 'react'
import './tasks.css'

const Task2 = () => {
  const timeRef = useRef(0)
  const timerRef = useRef(null)
  const displayRef = useRef(null)
  useEffect(() => {
    if (!timerRef.current) {
      handleStart()
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [])
  const handleStart = () => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => {
      timeRef.current += 1
      if (displayRef.current) {
        displayRef.current.textContent = String(timeRef.current)
      }
    }, 1000)
  }
  const handleStop = () => {
    clearInterval(timerRef.current)
    timerRef.current = null
  }
  const handleRestart = () => {
    handleStop()
    timeRef.current = 0
    if (displayRef.current) {
      displayRef.current.textContent = '0'
    }
  }

  return (
    <div className="task-card">
      <h4 className="section-title">Timer</h4>
      <div className="task-row">
        <span className="task-display" ref={displayRef}>0</span>
      </div>
      <div className="task-row">
        <button className="btn btn-primary" onClick={handleStart}>Start</button>
        <button className="btn btn-danger" onClick={handleStop}>Stop</button>
        <button className="btn btn-success" onClick={handleRestart}>Restart</button>
      </div>
    </div>
  )
}

export default Task2