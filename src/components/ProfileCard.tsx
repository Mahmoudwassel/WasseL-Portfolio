import { useEffect, useState } from "react";
import "./ProfileCard.css";

export default function ProfileCard() {
    const [position, setPosition] = useState({
        top: 0,
        left: 0,
        width: 350,
        height: 400,
        rotateY: 0,
    });

    useEffect(() => {
        const updatePosition = () => {
            const start = document.querySelector(".hero-image img");
            const end = document.querySelector(".about-card-placeholder");

            if (!start || !end) return;

            const startRect = start.getBoundingClientRect();
            const endRect = end.getBoundingClientRect();

            const startY = startRect.top + window.scrollY;
            const endY = endRect.top + window.scrollY;

            const targetTop = (window.innerHeight - endRect.height)/3;
            // const targetScroll = endY - targetTop - 50;

            const scrollStart = startY - startRect.top;
            const scrollEnd = endY - targetTop;

            const progress = Math.min(
                Math.max(
                    (window.scrollY - scrollStart) / (scrollEnd - scrollStart),
                    0
                ),
                1
            );

            setPosition({
                top: startRect.top + (targetTop - startRect.top) * progress,
                left: startRect.left + (endRect.left - startRect.left) * progress,
                width: startRect.width + (endRect.width - startRect.width) * progress,
                height: startRect.height + (endRect.height - startRect.height) * progress,
                rotateY: progress * 180,
            });
        };

        window.addEventListener("scroll", updatePosition);
        window.addEventListener("resize", updatePosition);
        updatePosition();

        return () => {
            window.removeEventListener("scroll", updatePosition);
            window.removeEventListener("resize", updatePosition);
        };
    }, []);

    return (
        <div
            className="profile-card"
            style={{
                top: position.top,
                left: position.left,
                width: position.width,
                height: position.height,
                transform: `perspective(1000px) rotateY(${position.rotateY}deg)`,
            }}
        >
            <div className="profile-front">
                <img src="/images/profile.png" alt="Wassel" />
            </div>

            <div className="profile-back">
                <h3>Degree</h3>
                <p>B.Sc. in Computers & Artificial Intelligence</p>

                <h3>Grade</h3>
                <p>Good</p>

                <h3>Role</h3>
                <p>Front-End Developer</p>

                <h3>Tech Stack</h3>
                <p>React & TypeScript</p>
            </div>
        </div>
    );
}