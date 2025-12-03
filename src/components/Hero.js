import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { assets } from '../assets/assets';

const Hero = () => {
    return (
        <section className="d-flex align-items-center" style={{ minHeight: '90vh', padding: '50px 0' }}>
            <Container>
                <Card style={styles.heroCard}>
                    <Card.Body className="p-5">
                        <Row className="align-items-center">

                            <Col lg={6} className="mb-5 mb-lg-0">
                                <h1 style={{ fontSize: '3.5rem', fontWeight: '700', lineHeight: '1.2', color: 'white' }}>
                                    Your AI-Powered <br />
                                    <span className="text-gradient">Design</span> Assistant
                                </h1>
                                <p className="mt-3 mb-4" style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '500px' }}>
                                    Unlock your creative potential. Seamlessly generate, customize,
                                    and perfect your designs with cutting-edge AI technology.
                                </p>
                                <div className="d-flex gap-3">
                                    <Button className="btn-custom-primary">
                                        Get Started
                                    </Button>
                                    <Button variant="outline-light" className="btn-custom-secondary">
                                        More Templates
                                    </Button>
                                </div>
                            </Col>

                            <Col lg={6} className="text-center">
                                <div style={styles.imageWrapper}>
                                    <img
                                        src={assets.heroMain}
                                        alt="AI Abstract Art"
                                        className="img-fluid"
                                        style={styles.heroImage}
                                    />
                                </div>
                            </Col>

                        </Row>
                    </Card.Body>
                </Card>
            </Container>
        </section>
    );
};

const styles = {
    heroCard: {
        backgroundColor: '#252525ff',
        border: '1px solid #262626',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
    },
    imageWrapper: {
        position: 'relative',
        display: 'inline-block',
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    heroImage: {
        maxHeight: '500px',
        width: '100%',
        objectFit: 'cover',
        mixBlendMode: 'screen',

        transform: 'scale(1.3) translate(15%, 10%)'
    }
};

export default Hero;