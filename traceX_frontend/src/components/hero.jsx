import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Hero = () => {
    const container = useRef();

    useGSAP(() => {
        const tl = gsap.timeline();

        // Initial state
        gsap.set('.hero-title-word', { y: 100, opacity: 0 });
        gsap.set('.hero-subtitle', { opacity: 0, x: -20 });
        gsap.set('.hero-cta', { opacity: 0, scale: 0.8 });

        tl.to('.hero-title-word', {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power4.out'
        })
            .to('.hero-subtitle', {
                opacity: 1,
                x: 0,
                duration: 0.6,
                ease: 'power2.out'
            }, "-=0.4")
            .to('.hero-cta', {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                ease: 'back.out(1.7)'
            }, "-=0.2");

    }, { scope: container });

    return (
        <section className="hero" ref={container}>
            <div className="hero-overlay"></div>
            <div className="hero-content glass-container">
                <h1 className="hero-title">
                    <span className="hero-title-word">Advanced</span>{' '}
                    <span className="hero-title-word highlight">Real-Time</span>{' '}
                    <span className="hero-title-word">Surveillance</span>
                </h1>
                <p className="hero-subtitle">
                    Monitor, analyze, and track vehicles and individuals with millisecond precision using live CCTV and video integration.
                </p>
                <div className="hero-cta">
                    <button className="cta-button primary">Start Exploring</button>
                    <button className="cta-button secondary">Learn More</button>
                </div>
            </div>
            <div className="scroll-indicator">
                <div className="mouse"></div>
                <p>Scroll to explore</p>
            </div>
        </section>
    );
};

export default Hero;
