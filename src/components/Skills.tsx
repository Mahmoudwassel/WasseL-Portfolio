import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import  {motion} from "framer-motion"
import "./Skills.css"
export default function Skills (){
    return(
        <Container>
            <section id="skills">
                <div className="Skills-header">
                    <motion.div initial={{opacity:0 , y:55}} whileInView={{opacity:1 , y:0}} transition={{duration:1}}>
                        <p>MY TECHNICAL LEVEL</p>
                        <h1>MY SKILLS</h1>
                    </motion.div>
                </div>
                <Row className="gx-5  align-items-center justify-content-center" >
                    <Col md={6} >
                        <motion.div className="Skills-card" initial={{opacity:0 , x:-30}} whileInView={{opacity:1 , x:0}} transition={{duration:1}}>
                            <h1>Front-End Development</h1>
                            <div className="Skills-items">
                                <p>HTML</p>
                                <p>CSS</p>
                                <p>JavaScript</p>
                                <p>React</p>
                                <p>TypeScript</p>
                            </div>
                        </motion.div>
                    </Col>
                    <Col md={6} >
                        <motion.div className="Skills-card" initial={{opacity:0 , x:30}} whileInView={{opacity:1 , x:0}} transition={{duration:1}}>
                            <h1>Tools & Technologies</h1>
                            <div className="Skills-items">
                                <p>Git</p>
                                <p>GitHub</p>
                                <p>BootStrap</p>
                                <p>React Bootstrap</p>
                            </div>
                        </motion.div>
                    </Col>
                </Row>
            </section>
        </Container>
    )
}