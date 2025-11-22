import './App.css'
import { Footer } from './layout/footer/Footer'
import { Header } from './layout/header/Header'
import { Contact } from './layout/sections/contacts/Contact'
import { Main } from './layout/sections/main/Main'
import { Skills } from './layout/sections/skills/Skills'

import {Particle} from "./components/particle/Particle.tsx";
import {GoTopBtn} from "./components/goTopBtn/GoTopBtn.tsx";
import { About } from './layout/sections/about/About.tsx'
import { Projects } from './layout/sections/projects/Projects.tsx'

function App() {
    return (
        <div className="App">
            <Particle/>
            <Header/>
            <Main/>
            <About/>
            <Skills/>
            <Projects/>
            {/* <Works/> */}
            <Contact/>
            {/* <Slogan/> */}
            <Footer/>
            <GoTopBtn/>
        </div>
    )
}

export default App

