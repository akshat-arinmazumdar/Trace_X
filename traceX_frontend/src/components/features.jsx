import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
    const sectionRef = useRef();

    const features = [
        {
            title: "Live CCTV & Tracking",
            description: "Access real-time camera feeds and track vehicles or individuals across global networks.",
            icon: "📹"
        },
        {
            title: "Image Workspace",
            description: "Upload and analyze images in a dedicated workspace for deep forensics.",
            icon: "🖼️"
        },
        {
            title: "Intelligent Alerts",
            description: "Receive instant notifications for suspicious activities or defined targets.",
            icon: "🚨"
        }
    ];

    useGSAP(() => {
        gsap.set('.feature-card', { y: 60, opacity: 0 });
        gsap.to('.feature-card', {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        });
    }, { scope: sectionRef });

    return (
        <section className="features-section" ref={sectionRef} id="features">
            <div className="container">
                <h2 className="section-title">Advanced Capabilities</h2>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card glass-container">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
