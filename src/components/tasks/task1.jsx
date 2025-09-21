import React, { useRef, useEffect } from 'react';
import './tasks.css';

const Task1 = () => {
  const inpRef = useRef("")
  useEffect(() => {
    inpRef.current.focus()
  }, [])
  return (
    <>
    <div className="task-card">
      <h4 className="section-title">Auto-focused Input</h4>
      <div className="task-row">
        <input ref={inpRef} type="text" placeholder="Type here..." className="task-input" />
      </div>
    </div>
    </>
  )
}

export default Task1