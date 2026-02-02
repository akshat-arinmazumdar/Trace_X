import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HowItWorks = () => {
    const sectionRef = useRef();

    const steps = [
        { step: "01", title: "Integrate", description: "Connect live CCTV, satellite, and video sources to the TraceX node." },
        { step: "02", title: "Detect", description: "AI-driven models identify and isolate targets in the visual field." },
        { step: "03", title: "Track", description: "Real-time processing builds historical and live tracking timelines." },
        { step: "04", title: "Control", description: "Strict access control ensuring privacy with independent admin restrictions." }
    ];

    useGSAP(() => {
        gsap.set('.step-item', { x: -50, opacity: 0 });
        gsap.to('.step-item', {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 70%',
            },
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.2,
            ease: 'power2.out'
        });
    }, { scope: sectionRef });

    return (
        <section className="how-it-works" ref={sectionRef} id="how-it-works">
            <div className="container">
                <h2 className="section-title">The Logical Process</h2>
                <div className="steps-container">
                    {steps.map((item, index) => (
                        <div key={index} className="step-item">
                            <div className="step-number">{item.step}</div>
                            <div className="step-content">
                                <h3 className="step-title">{item.title}</h3>
                                <p className="step-description">{item.description}</p>
                            </div>
                            {index !== steps.length - 1 && <div className="step-connector"></div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
