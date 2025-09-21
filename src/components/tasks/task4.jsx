import { useRef } from "react"
import './tasks.css'
import videoFile from "../../Assets/Video.mp4"
import AudioFile from "../../Assets/9.mp3"

const Task4 = () => {
  const handleVideo = useRef(null)
  const audioRef = useRef(null)

  const handlePlay = () => { if (audioRef.current) audioRef.current.play() }
  const handlePause = () => { if (audioRef.current) audioRef.current.pause() }
  const handleRestart = () => { if (audioRef.current) { audioRef.current.currentTime = 0; handlePlay() } }

  const videoPlay = () => { if (handleVideo.current) handleVideo.current.play() }
  const videoPause = () => { if (handleVideo.current) handleVideo.current.pause() }

  return (
    <div className="task-card">
      <h4 className="section-title">Media Controls</h4>
      <div className="task-row">
        <div className="media">
          <video controls ref={handleVideo} src={videoFile}> </video>
        </div>
      </div>
      <div className="task-row">
        <button className="btn btn-primary" onClick={videoPlay}>Play Video</button>
        <button className="btn btn-danger" onClick={videoPause}>Pause Video</button>
      </div>
      <div className="task-row" style={{ marginTop: 12 }}>
        <div className="media">
          <audio ref={audioRef} src={AudioFile} controls> </audio>
        </div>
      </div>
      <div className="task-row">
        <button className="btn btn-success" onClick={handlePlay}>Play Audio</button>
        <button className="btn btn-danger" onClick={handlePause}>Pause Audio</button>
        <button className="btn btn-primary" onClick={handleRestart}>Restart Audio</button>
      </div>
    </div>
  )
}

export default Task4