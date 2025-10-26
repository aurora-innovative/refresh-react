import { useEffect, useState } from "react"
import HeroSection from "./components/HeroSection"
import Navbar from "./components/Navbar"


function App() {
  const [count, setCount] = useState(5);

  const handleIncrease = () => {
    setCount(count + 1)
  }


  useEffect(() => {
    let timer = setTimeout(() => {
      console.log("timer start")
      handleIncrease()
    }, 1000)

    if (count === 10) {
      clearTimeout(timer)
    }

  }, [count])

  return (
    <>
      <Navbar />
      <div className="h-[calc(100vh-64px)] flex-col gap-5 text-3xl bg-gray-800 text-white flex items-center justify-center" >
        <span>{count}</span>
        <button onClick={handleIncrease} className="bg-white text-black text-xl">Click me</button>
      </div>
    </>
  )
}

export default App
