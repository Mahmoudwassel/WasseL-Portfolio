import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col"
import "./Projects.css"
import {motion} from "framer-motion"
export default function Projects(){
    return(
        <Container>
            <section id="projects">
                <div className="Projects-title">
                    <p>My Recent Work</p>
                    <h1>My Projects</h1>
                </div>
                <Row className="justify-content-center">
                    <Col md={4}>
                        <motion.div initial={{opacity:0 , x:-40}} whileInView={{opacity:1 , x:0}} transition={{duration:2}}>
                            <div className="movie-web Project">
                                <h2>Movie Website</h2>
                                <p>A responsive movie web application that allows users to explore movies, view movie details, watch trailers, and manage their favorite movies.</p>
                                <h3>Technologies:</h3>
                                <span>React, Redux Toolkit, React Router, TMDB API.</span>
                                <div className="features">
                                    <h3>Features:</h3>
                                    <ul>
                                        <li>Browse popular movies.</li>
                                        <li>View detailed movie information.</li>
                                        <li>Watch movie trailers.</li>
                                        <li>Add and manage favorite movies.</li>
                                    </ul>
                                </div>
                                <div className="project-buttons">
                                    <a href="https://mahmoudwassel.github.io/movie-website/" target="-blank" rel="noopener noreferrer">Live Demo</a>
                                    <a href="https://github.com/Mahmoudwassel/movie-website" target="-blank" rel="noopener noreferrer">GitHub</a>
                                </div>
                            </div>
                        </motion.div>
                    </Col>
                    <Col md={4}>
                        <motion.div initial={{opacity:0 , y:40}} whileInView={{opacity:1 , y:0}} transition={{duration:0.8}}>
                            <div className="Wass-stor Project" >
                                <h2>Wassel Store</h2>
                                <p>A modern and responsive e-commerce web application that allows user sto browse products, search and filter items, view product details,and manage their shopping cart.</p>
                                <h3>Technologies:</h3>
                                <span>React, Redux Toolkit, React Router, React Bootstrap, Fake Store API.</span>
                                <div className="features">
                                    <h3>Features:</h3>
                                    <ul>
                                        <li>Browse products from an external API.</li>
                                        <li>Search and filter products by category.</li>
                                        <li>View detailed product information.</li>
                                        <li>Add and remove products from the shopping cart.</li>
                                        <li>Manage product quantities and calculate the total price.</li>
                                        <li>Save cart data using Local Storage.</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </Col>
                    <Col md={4}>
                        <motion.div initial={{opacity:0 , x:40}} whileInView={{opacity:1 , x:0}} transition={{duration:2}}>
                            <div className="Real Estate Website Project">
                                <h2>Real Estate Website</h2>
                                <p>A modern and responsive real estate website designed to showcase properties and provide users with an easy way to explore available houses and apartments</p>
                                <h3>Technologies</h3>
                                <span>HTML , CSS , JavaScript , React .</span>
                                <div className="features">
                                    <h3>features:</h3>
                                    <ul>
                                        <li>Browse available properties.</li>
                                        <li>View property details and images.</li>
                                        <li>Responsive design for different screen sizes.</li>
                                        <li>Clean and user-friendly interface.</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </Col>
                </Row>
            </section>
        </Container>
    )
}