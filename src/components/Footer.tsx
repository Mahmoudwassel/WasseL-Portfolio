
import Container  from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import './Footer.css'
export default function Footer(){
    return(
        <section id='Footer'>
            <Container>
                <Row className="top">
                    <Col md={4} className="part">
                        <h2>Wassel</h2>
                        <p>Front-end Developer</p>
                    </Col>
                    <Col md={4} className="part">
                        <h2>Follow Me</h2>
                        <a href="https://github.com/Mahmoudwassel" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href="https://www.linkedin.com/in/mahmoud-wassel-921612236/" target="_blank" rel="noopener noreferrer">Linkedin</a>
                        <a href="mailto:mahmoudanwarwassel981@gmail.com">Email</a>
                    </Col>
                    <Col md={4} className="part">
                        <h2>Let's Work Together</h2>
                        <p>Have a project in mind? Let's build something great together.</p>
                    </Col>
                </Row>
                <Row>
                    <Col className="bottom">
                        <p>© 2026 Wassel. All Rights Reserved.</p>
                    </Col>
                </Row>
            </Container>
        </section>
    )   
}