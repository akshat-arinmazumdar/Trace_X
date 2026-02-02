import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TechStack = () => {
    const sectionRef = useRef();

    const technologies = [
        {
            name: "Neural Networks",
            detail: "YOLOv8 & SSD Architectures",
            description: "Proprietary models optimized for high-speed object detection and classification.",
            icon: "🧠"
        },
        {
            name: "Computer Vision",
            detail: "OpenCV & GStreamer",
            description: "Advanced image processing pipeline for real-time video stream manipulation.",
            icon: "👁️"
        },
        {
            name: "Stream Processing",
            detail: "Zero-Latency Pipeline",
            description: "Custom C++ backends ensuring sub-millisecond data processing speeds.",
            icon: "⚡"
        },
        {
            name: "Data Privacy",
            detail: "AES-256 Encryption",
            description: "Strict end-to-end encryption for all surveillance logs and tracking data.",
            icon: "🛡️"
        }
    ];

    useGSAP(() => {
        gsap.set('.tech-card', { scale: 0.8, opacity: 0 });
        gsap.to('.tech-card', {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
            },
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'back.out(1.2)'
        });
    }, { scope: sectionRef });

    return (
        <section className="tech-stack" ref={sectionRef} id="tech">
            <div className="container">
                <h2 className="section-title">The Technology Behind TraceX</h2>
                <div className="tech-grid">
                    {technologies.map((tech, index) => (
                        <div key={index} className="tech-card glass-container">
                            <div className="tech-icon">{tech.icon}</div>
                            <h3 className="tech-name">{tech.name}</h3>
                            <span className="tech-detail">{tech.detail}</span>
                            <p className="tech-description">{tech.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
