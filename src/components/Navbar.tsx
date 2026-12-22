import Navbar from "react-bootstrap/Navbar"; //الشريط الرئيسي
import Nav from "react-bootstrap/Nav"; //بيحتوي على روابط التنقل
import Container from "react-bootstrap/Container";  // بيحدد عرض المحتوى وينظمه
import './Navbar.css'
import {FaSun , FaMoon} from "react-icons/fa";
import {useState,useEffect} from "react";

import {motion} from "framer-motion";
type NavbarProps = {theme:string;
                    onToggleTheme:()=>void;
}
function MyNavbar({theme , onToggleTheme} : NavbarProps){
    const [activeSection , SetActiveSection] = useState("home");
    useEffect(()=>{
        const sections = document.querySelectorAll("section[id]")
        const observer = new IntersectionObserver(
            (entries)=>{
                entries.forEach((entry)=>{
                    if(entry.isIntersecting){
                        SetActiveSection(entry.target.id);
                    }
                })
            },{
                rootMargin:"-30% 0% -60% 0px" 
            }
        );
        sections.forEach((section)=>observer.observe(section));
        return()=>observer.disconnect();
    },[])
    const linkVariants = {
        hidden:{opacity:0 , y:-10},
        visible:{opacity:1 ,y:0}
    }
    return(
        <Navbar expand="lg" className="portifolio-navbar">
            <Container>
                <motion.div initial={{opacity:0 , y:-20}} animate={{opacity:1 , y:0}} transition={{duration:0.8}}>
                    <Navbar.Brand href="#home">mahmoud <span className="brand-highlight" >Wassel</span></Navbar.Brand>
                </motion.div>
                <Navbar.Toggle aria-controls="basic-navbar-nav"/>{/* menu button that open and close the list */}
                <Navbar.Collapse id="basic-navbar-nav"> {/* the part that appear and hidden */} 
                    <motion.div  className="ms-auto" initial="hidden" animate="visible" variants={{
                        hidden:{opacity:0},
                        visible:{
                            opacity:1,
                            transition:{staggerChildren:0.2} // الفاصل الزمني
                        }
                        }}>
                        <Nav>
                            <motion.div variants={linkVariants}>
                                <Nav.Link href="#home" active={activeSection ==="home"}>Home</Nav.Link>
                            </motion.div>
                            <motion.div variants={linkVariants}>
                                <Nav.Link href="#about" active={activeSection ==="about"}>About</Nav.Link>
                            </motion.div>
                            <motion.div variants={linkVariants}>
                                <Nav.Link href="#skills" active={activeSection ==="skills"}>Skills</Nav.Link>
                            </motion.div>
                            <motion.div variants={linkVariants}>
                                <Nav.Link href="#projects" active={activeSection ==="projects"}>Projects</Nav.Link>
                            </motion.div>
                            <motion.div variants={linkVariants}>
                                <Nav.Link href="#contact" active={activeSection ==="contact"}>Contact</Nav.Link>
                            </motion.div>
                            <button className="theme-toggle" aria-label="toggle theme" onClick={onToggleTheme}>{theme === "light" ? <FaMoon/> : <FaSun/>}</button>
                        </Nav>
                    </motion.div>

                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}
export default MyNavbar;

