import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { assets } from '../assets/assets';

const Features = () => {
    const featuresList = [
        {
            title: "Upload Brief",
            text: "Share your project details and let our AI grasp your vision instantly.",
            icon: assets.features.upload
        },
        {
            title: "Generate Designs",
            text: "Watch as our AI crafts unique design ideas tailored specifically to you.",
            icon: assets.features.generate
        },
        {
            title: "Refine Creation",
            text: "Perfect your chosen concept with easy-to-use customization tools.",
            icon: assets.features.refine
        }
    ];

    return (
        <section style={{ padding: '80px 0' }}>
            <Container>

                <Row className="mb-5">
                    <Col lg={6}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '15px', color: 'white' }}>
                            Unleash Your <span className="text-gradient">Creativity</span>
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                            Discover how our AI-Powered Design Assistant transforms your ideas into stunning designs effortlessly.
                        </p>
                    </Col>
                </Row>

                <Row>
                    {featuresList.map((item, index) => {
                        const IconComponent = item.icon;

                        return (
                            
                            <Col lg={4} md={4} sm={12} key={index} className="mb-4">

                                <div style={styles.card}>
                                    <div style={{ padding: '30px' }}>

                                        <div style={styles.iconBox}>
                                            <IconComponent style={{ fontSize: 32, color: '#8b5cf6' }} />
                                        </div>

                                        <h4 style={{ color: 'white', fontWeight: '600', marginBottom: '15px' }}>
                                            {item.title}
                                        </h4>

                                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', margin: 0 }}>
                                            {item.text}
                                        </p>

                                    </div>
                                </div>
                            </Col>
                        );
                    })}
                </Row>

            </Container>
        </section>
    );
};

const styles = {
    card: {
        backgroundColor: '#171717', 
        border: '1px solid #262626',
        borderRadius: '16px',
        height: '100%', 
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'default'
    },
    iconBox: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '20px'
    }
};

export default Features;

