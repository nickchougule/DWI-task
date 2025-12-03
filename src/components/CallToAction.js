// src/components/CallToAction.js
import React from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import { assets } from '../assets/assets';

const CallToAction = () => {
    return (
        <section className="py-5" style={{ marginBottom: '50px' }}>
            <Container>
                <div style={styles.card}>
                    <Row className="align-items-center">
                        <Col lg={7} className="p-5">
                            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '20px', color: 'white' }}>
                                Start Your Design <br /> Journey Today
                            </h2>
                            <p className="mb-4" style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                                Sign up now and experience the power of AI-driven design without any commitment.
                            </p>
                            <Button className="btn-custom-primary">
                                Get Started
                            </Button>
                        </Col>
                        <Col lg={5} className="d-none d-lg-block" style={{ height: '300px', position: 'relative', overflow: 'hidden' }}>
                            <img
                                src={assets.ctaBackground}
                                alt="Abstract Purple"
                                style={styles.bgImage}
                            />
                            <div style={styles.gradientOverlay}></div>
                        </Col>
                    </Row>
                </div>
            </Container>
        </section>
    );
};

const styles = {
    card: {
        backgroundColor: 'var(--card-bg)',
        border: '1px solid #262626',
        borderRadius: '16px',
        overflow: 'hidden',
        position: 'relative'
    },
    bgImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        mixBlendMode: 'screen',
        transform: 'scale(1.5)',
    },
    gradientOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to right, #171717 0%, transparent 100%)',
        pointerEvents: 'none'
    }
};

export default CallToAction;