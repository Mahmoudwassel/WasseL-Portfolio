import Container from "react-bootstrap/Container"
import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import {motion} from "framer-motion"
import "./About.css"
export default function About(){
    return(
        <Container>
            <section id="about">
                <Row className=" gy-5 gx-5 about-content align-items-center ">
                    <Col md={6} className="order-2 order-md-1">
                        <div className="about-card about-card-placeholder"> {/* about-card */}
                            <div className="mb-2">
                                <h3>Degree :</h3>
                                <p> B.Sc. in Computers & Artificial Intelligence</p>
                            </div>
                            <div className="mb-2" >
                                <h3>Grade :</h3>
                                <p>Good</p>
                            </div>
                            <div className="mb-2">
                                <h3>Role :</h3>
                                <p>Front-End Developer</p>    
                            </div>
                            <div className="mb-2">
                                <h3>Tech Stack :</h3>
                                <p> React & TypeScript</p>
                            </div>
                        </div>
                    </Col>
                    <Col md={6} className="order-1 order-md-2">
                        <motion.div initial={{opacity:0 , x:-39}}  whileInView={{opacity:1  , x:0}} transition={{duration:2}}> {/* viewport={{ once: true }} */}
                            <p className="about-subtitle">GET To KNOW ME</p>
                            <h2>About Me</h2>
                        </motion.div>
                        <p className="about-description">I hold a Bachelor's degree in Computers and Artificial Intelligence. I enjoy turning ideas into practical digital experiences, focusing on clean code, intuitive interfaces, and continuous learning.</p>
                    </Col>
                </Row>
            </section>
        </Container>
    )
}