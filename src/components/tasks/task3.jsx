import React, { useRef } from 'react'
import './tasks.css'

const Task3 = () => {
  const displayRef = useRef(null)
  const refCount = useRef(0)
  const handleInc = () => {
    refCount.current += 1
    displayRef.current.textContent = refCount.current
  }
  const handleDec = () => {
    if (refCount.current > 0) {
      refCount.current -= 1
      displayRef.current.textContent = refCount.current
    }
  }
  // component renders once; counter updates via ref without re-render

  return (
    <div className="task-card">
      <h4 className="section-title">Ref Counter</h4>
      <div className="task-row">
        <span className="task-display" ref={displayRef}>0</span>
      </div>
      <div className="task-row">
        <button className="btn btn-success" onClick={handleInc}>Increment</button>
        <button className="btn btn-danger" onClick={handleDec}>Decrement</button>
      </div>
    </div>
  )
}

export default Task3