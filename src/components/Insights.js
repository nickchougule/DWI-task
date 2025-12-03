// src/components/Insights.js
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { assets } from '../assets/assets';

const Insights = () => {
    const posts = [
        {
            title: "Starting and Growing a Career in Web Design",
            date: "Apr 8, 2022",
            readTime: "6 min read",
            img: assets.blog.post1
        },
        {
            title: "Create a Landing Page That Performs Great",
            date: "Mar 15, 2022",
            readTime: "5 min read",
            img: assets.blog.post2
        },
        {
            title: "How Can Designers Prepare for the Future?",
            date: "Feb 28, 2022",
            readTime: "7 min read",
            img: assets.blog.post3
        }
    ];

    return (
        <section style={{ padding: '80px 0' }}>
            <style type="text/css">
                {`
          .insight-card {
            transition: all 0.3s ease-in-out;
          }
          .insight-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 10px 30px rgba(139, 92, 246, 0.15);
            border-color: #8b5cf6 !important;
          }
          .insight-card:hover .read-more-btn {
            color: #8b5cf6;
          }
        `}
            </style>

            <Container>
                <div className="mb-5">
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'white' }}>
                        Stay Inspired with Our <br />
                        <span className="text-gradient">Latest Insights</span>
                    </h2>
                </div>

                <Row>
                    {posts.map((post, index) => (
                        <Col md={4} key={index} className="mb-4">
                            <Card className="h-100 insight-card" style={styles.card}>

                                <div style={{ padding: '15px' }}>
                                    <Card.Img
                                        variant="top"
                                        src={post.img}
                                        style={styles.cardImage}
                                    />
                                </div>

                                <Card.Body className="d-flex flex-column pt-0">
                                    <div className="d-flex justify-content-between small mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>
                                        <span>{post.date}</span>
                                        <span>{post.readTime}</span>
                                    </div>

                                    <h5 className="mb-3" style={{ color: 'white', fontWeight: '600', lineHeight: '1.4' }}>
                                        {post.title}
                                    </h5>

                                    <div className="mt-auto pt-3">
                                        <span className="read-more-btn" style={styles.readMore}>
                                            Read Article &rarr;
                                        </span>
                                    </div>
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
        backgroundColor: '#1e1e1eff',
        border: '1px solid #333',
        borderRadius: '20px',
        overflow: 'hidden'
    },
    cardImage: {
        height: '220px',
        objectFit: 'cover',
        borderRadius: '16px',
        width: '100%'
    },
    readMore: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontWeight: '600',
        fontSize: '0.9rem',
        cursor: 'pointer',
        transition: 'color 0.3s'
    }
};

export default Insights;