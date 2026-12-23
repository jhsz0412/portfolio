import { useEffect } from "react"
import AOS from "aos"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"

export default function App() {
  useEffect(() => {
    // AOS initialises before React mounts, so re-scan the rendered DOM.
    AOS.refreshHard()
  }, [])

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}
