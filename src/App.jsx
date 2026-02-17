import React from 'react'
import { useState } from 'react'
import { useRef } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';


const App = () => {

 const [sec, setsec] = useState(0)
 const [task, setTask] = useState("")
 const [IsRunning, setIsRunning] = useState(null)

 const intervalRef = useRef(null)
 console.log(intervalRef)


 const startTimer = () => {
  if (!task) {
    alert("Please enter a task")
    return
  }
  setIsRunning(true)
  intervalRef.current = setInterval(() => {
    setsec((prev) => prev + 1)
  }, 1000);
 }

 const pauseTimer = () => {
  clearInterval(intervalRef.current)
 }

 const resetTimer = () => {
  clearInterval(intervalRef.current)
  setsec(0)
  setIsRunning(false)
 }


  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card p-5 shadow-lg" style={{ maxWidth: '500px', width: '100%' }}>
        <h1 className="text-center mb-4">Focus Timer for {task || 'Your Task'}</h1>
        
        <div className="mb-4">
          <input 
            onChange={(e) => setTask(e.target.value)} 
            type="text" 
            placeholder='Enter your task...' 
            className="form-control form-control-lg"
          />
        </div>
        
        <div className="text-center mb-5">
          <h2 className="display-4 text-primary fw-bold">{sec} seconds</h2>
        </div>

        <div className="d-flex gap-3 justify-content-center">
          {IsRunning ? (
            <button onClick={pauseTimer} className="btn btn-warning btn-lg">Pause</button>
          ) : (
            <button onClick={startTimer} className="btn btn-success btn-lg">Start</button>
          )}
          <button onClick={resetTimer} className="btn btn-danger btn-lg">Reset</button>
        </div>
      </div>
    </div>
  )
}

export default App