import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Vision = () => {
    const sectionRef = useRef();

    useGSAP(() => {
        gsap.set('.vision-text', { scale: 0.9, opacity: 0 });
        gsap.to('.vision-text', {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
            },
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'power3.out'
        });
    }, { scope: sectionRef });

    return (
        <section className="vision-section" ref={sectionRef} id="vision">
            <div className="container">
                <div className="vision-content glass-container">
                    <h2 className="section-title">Security & Privacy</h2>
                    <p className="vision-text">
                        TraceX delivers an efficient, secure, and user-friendly surveillance
                        experience. We maintain strict access control: Admins manage only basic
                        system integrity and login data, with strictly no access to live
                        surveillance operations or private tracking records.
                    </p>
                    <div className="vision-stats">
                        <div className="stat-item">
                            <span className="stat-num">Strict</span>
                            <span className="stat-label">Privacy Control</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-num">Private</span>
                            <span className="stat-label">User Operations</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-num">HUD</span>
                            <span className="stat-label">Real-time HUD</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Vision;
