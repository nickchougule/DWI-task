import React from 'react';
import { Container } from 'react-bootstrap';
import { assets } from '../assets/assets';

const Brands = () => {
    const scrollingLogos = [...assets.brands, ...assets.brands];

    return (
        <section style={{ padding: '60px 0', borderBottom: '1px solid #262626', overflow: 'hidden' }}>
            <Container fluid>
                <div className="marquee-container">
                    <div className="marquee-track">
                        {scrollingLogos.map((logoUrl, index) => (
                            <div key={index} style={styles.logoWrapper}>
                                <img
                                    src={logoUrl}
                                    alt="Brand Logo"
                                    style={styles.brandLogo}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
};

const styles = {
    logoWrapper: {
        display: 'inline-block',
        margin: '0 50px',
        verticalAlign: 'middle',
    },
    brandLogo: {
        height: '35px',
        width: 'auto',
        opacity: 0.8, 
        filter: 'brightness(0) invert(1)', 
        transition: 'opacity 0.3s'
    }
};

export default Brands;