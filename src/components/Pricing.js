import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(false);

    const plans = [
        {
            name: "Free",
            price: "$0/m",
            description: "Free forever",
            features: ["Basic AI-generated designs", "Access to customization tools", "Standard templates library", "5 projects per month"],
            isPopular: false,
        },
        {
            name: "Basic",
            price: isYearly ? "$149.99/y" : "$14.99/m",
            description: "Billed Monthly",
            features: ["Advanced AI-generated designs", "Full access to customization tools", "Premium templates library", "Unlimited projects", "Priority email support"],
            isPopular: true,
        },
        {
            name: "Pro",
            price: isYearly ? "$299.99/y" : "$29.99/m",
            description: "Billed Monthly",
            features: ["All features included in Pro Plan", "Dedicated account manager", "Custom AI solutions", "Onboarding sessions", "24/7 priority support"],
            isPopular: false,
        },
    ];

    return (
        <section style={{ padding: '80px 0' }}>
            <style type="text/css">
                {`
                    .pricing-card-wrapper {
                        transition: all 0.3s ease-in-out;
                    }
                    .pricing-card-wrapper:hover {
                        transform: translateY(-10px);
                        box-shadow: 0 10px 30px rgba(139, 92, 246, 0.15) !important;
                        border-color: #7442e8ff !important;
                    }
                    .feature-item {
                        border-bottom: 1px solid rgba(255,255,255,0.05);
                        padding-bottom: 8px;
                        margin-bottom: 8px;
                    }
                    .feature-item:last-child {
                        border-bottom: none;
                    }
                `}
            </style>

            <Container>
                <div className="text-center mb-5">
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '700' }}>
                        Affordable Plans for <br />
                        <span className="text-gradient">Every Need</span>
                    </h2>
                    <p className="text mt-3 mb-4">
                        Choose the perfect plan for your design projects, from startups to enterprises.
                    </p>

                    <div className="d-flex justify-content-center align-items-center gap-3">
                        <span style={{ color: !isYearly ? 'white' : 'grey' }}>Monthly</span>
                        <Form.Check
                            type="switch"
                            id="billing-switch"
                            checked={isYearly}
                            onChange={() => setIsYearly(!isYearly)}
                            style={{ transform: 'scale(1.2)' }}
                        />
                        <span style={{ color: isYearly ? 'white' : 'grey' }}>Yearly</span>
                    </div>
                </div>

                <Row className="align-items-stretch">
                    {plans.map((plan, index) => (
                        <Col lg={4} md={6} key={index} className="mb-4">
                            <Card
                                className={`h-100 pricing-card-wrapper ${plan.isPopular ? 'popular-card' : ''}`}
                                style={plan.isPopular ? styles.activeCard : styles.card}
                            >
                                <Card.Body className="d-flex flex-column p-4">
                                    <h6 className="mb-3" style={{ opacity: 0.9, letterSpacing: '1px', fontWeight: '600' }}>
                                        {plan.name.toUpperCase()}
                                    </h6>
                                    <h2 className="mb-1" style={{ fontWeight: '700', fontSize: '2.5rem' }}>
                                        {plan.price}
                                    </h2>
                                    <p style={{ fontSize: '0.9rem', opacity: 0.7, marginBottom: '30px' }}>
                                        {plan.description}
                                    </p>

                                    <ul className="list-unstyled mb-4" style={{ flex: 1 }}>
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="feature-item d-flex align-items-start" style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' }}>
                                                <span style={{ marginRight: '10px', color: '#8b5cf6', fontSize: '1.2rem', lineHeight: '1' }}>
                                                    •
                                                </span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <Button
                                        style={plan.isPopular ? styles.activeBtn : styles.btn}
                                        className="w-100 mt-auto py-2"
                                    >
                                        Get Started
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

const styles = {
    card: {
        backgroundColor: '#171717',
        border: '1px solid #333',
        borderRadius: '16px',
        color: 'white',
        position: 'relative',
        zIndex: 1
    },
    activeCard: {
        background: 'var(--primary-gradient)',
        border: 'none',
        borderRadius: '16px',
        color: 'white',
        transform: 'scale(1.05)',
        zIndex: 2,
        boxShadow: '0 10px 40px rgba(83, 36, 193, 0.4)'
    },
    btn: {
        background: 'transparent',
        border: '1px solid rgba(255,255,255,0.3)',
        color: 'white',
        fontWeight: '600',
        borderRadius: '8px'
    },
    activeBtn: {
        background: 'white',
        color: '#351386ff',
        border: 'none',
        fontWeight: '700',
        borderRadius: '8px'
    }
};

export default Pricing;