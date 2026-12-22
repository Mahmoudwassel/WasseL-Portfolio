import Hero from "./components/Hero.tsx"
import About from "./components/About.tsx"
import Skills from "./components/Skills.tsx"
import Projects from "./components/Projects.tsx"
import Contact from "./components/Contact.tsx"
import Footer from './components/Footer.tsx'
import './App.css'
// import ProfileCard from "./components/profileCard.tsx"
import MyNavbar from './components/Navbar';
import {useState ,  useEffect} from "react";
function App() {
  const [theme,setTheme] = useState(()=>{
    return localStorage.getItem("theme") || "light";
  });
  useEffect(()=>{
    document.body.setAttribute("data-theme",theme)
  },[theme])

  const toggleTheme = ()=>{
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme",newTheme)
  }
  return (
    <>
      <MyNavbar theme={theme} onToggleTheme={toggleTheme}/>
      {/* <ProfileCard/> */}
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App
