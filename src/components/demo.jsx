import { useState, useEffect, useRef } from 'react'

const Demo = () => {
  const [count, setCount] = useState(0)
  const ref = useRef(0)
  const h1ref = useRef("")
  const inputRef = useRef()
  const renderCount = useRef(0)


  useEffect(() => {
    inputRef.current.focus()
    inputRef.current.value = "hello"
    document.title = "modified title"
    renderCount.current += 1
  }, [count])

  const handleInc = () => {
    setCount(count + 1)
    ref.current += 1
    h1ref.current.innerHTML = "heading"
    // console.log("ref value", ref.current);
    // console.log("useState val", count);
    // console.log(inputRef.current.value);
  }

  // console.log(h1ref.current);
  // console.log("hi");
  console.log("count", count);
  console.log("render count", renderCount.current);




  // h1ref.current.onClick = () => {
  //   alert("hi is clicked")
  // }
  return (
    <div>
      <div>Count: {ref.current}</div>
      <button onClick={handleInc}>inc</button>
      <h1 ref={h1ref}>h1</h1>
      <input ref={inputRef} type="text" />
    </div>
  )
}

export default Demo