import Container  from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "./Contact.css"
import {motion} from "framer-motion";
import { useRef } from "react";
import emailjs from "@emailjs/browser"
export default function Contact(){
    const form = useRef<HTMLFormElement>(null);
    const sendEmail=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(!form.current) return;
        emailjs.sendForm(
            "service_bpm3pio",
            "template_n3rc3pj",
            form.current,
            "gFppO-rOeuS31DoJK"
        ).then(() => {
            alert("Message sent successfully!");
            form.current?.reset();
        }).catch((error) => {
            console.log(error);
            alert("Failed to send message!");
        });
    }
    return (
        <Container>
            <section id="contact">
                <motion.div className="contact-header" initial={{opacity:0 , y:-50}} whileInView={{opacity:1 , y:0}} transition={{duration:1}}>
                    <p>GET IN TOUCH</p>
                    <h1>Contact Me</h1>
                </motion.div>
                <Row className="align-items-center gx-5">
                    <Col md={5}> 
                        <motion.div className="contact-info" initial={{opacity:0 , x:-30}} whileInView={{opacity:1 , x:0}} transition={{duration:1}} >
                            <h2>Let's Talk</h2>
                            <p>feel free to contact me for job opportunities,
                                projects , or any questions.
                            </p>
                            <div className="contact-item">
                                <h3>Email</h3>
                                <p>mahmoudanwarwassel981@gmail.com</p>
                            </div>
                            <div className="contact-item">
                                <h3>GitHub</h3>
                                <a href="https://github.com/Mahmoudwassel" target="_blank" rel="noopener noreferrer">Visit My GitHub</a>
                            </div>
                            <div className="contact-item">
                                <h3>LinkedIn</h3>
                                <a href="https://www.linkedin.com/in/mahmoud-wassel-921612236/" target="_blank" rel="noopener noreferrer">Vist My Linkedin</a>
                            </div>
                        </motion.div>
                    </Col>
                    <Col md={7}>
                        <motion.div className="contact-form" initial={{opacity:0 , x:50}} whileInView={{opacity:1 , x:0}} transition={{duration:1}}>
                            <h2>Send Me a Message</h2>
                            <form ref={form} onSubmit={sendEmail}>
                                <div className="form-group">
                                    <input type="text" placeholder="Your Name"  name="from_name" minLength={3}/>
                                </div>
                                <div className="form-group">
                                    <input type="email" placeholder="Your Email" name="from_email" required/>
                                </div>
                                <div className="form-group">
                                    <input type="text" placeholder="Subject" name="subject" required minLength={5}/>
                                </div>
                                <div className="form-group">
                                    <textarea placeholder="Your Message:-"  name="message" required minLength={10} />
                                </div>
                                <button type="submit">Send</button>
                            </form>
                        </motion.div>
                    </Col>
                </Row>
            </section>
        </Container>
    ) 
}