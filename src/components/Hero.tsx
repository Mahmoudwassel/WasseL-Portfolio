import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col"
import "./Hero.css"
import {motion} from "framer-motion";
import {useState, useEffect} from "react";
export default function Hero(){
    const[name , setName] = useState("")
    const text = "Hi , I'm Mahmoud Anwar Wassel"
    useEffect(()=>{
        let index = 0 ;
        const interval = setInterval(()=>{
            setName(text.slice(0,index + 1));
            index ++ ;
            if(index >= text.length){
                clearInterval(interval);
            }
        },100)
        return()=>clearInterval(interval)
    },[])
    return(
        <Container>
            <section id="home">
                <Row className="align-items-center ">
                    <Col md={6} className="gap">
                        <motion.div className="hero-content" initial={{opacity:0 , y:58}} animate={{opacity:1, y:0}} transition={{duration:2}}>
                            <p>WELCOME TO MY PORTFOLIO</p>
                            <h1>{name}<span className="type-cursor">|</span></h1>
                            <h2>Front-End Developer</h2>
                            <p>I build modern and responsive web applications using React and TypeScript.</p>
                            <div className="hero-buttons">
                                <button onClick={()=>document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}> View Projects </button>
                                <button onClick={()=> document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>Contact Me</button>
                            </div>
                        </motion.div>
                    </Col>
                    <Col md={6}>
                        <motion.div className="hero-image" initial={{opacity:0 , x:40}} whileInView={{opacity:1,x:0}} transition={{duration:1 , delay:0.3 }}>
                            <img src={`${import.meta.env.BASE_URL}images/profile.png`} />
                        </motion.div>
                    </Col>
                </Row>
            </section>
        </Container>
    )
}