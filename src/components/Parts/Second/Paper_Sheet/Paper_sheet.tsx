import React, { useState } from 'react';
import paper_img from '../../../../assets/Paper.png'
import './Paper_Sheet.css';

interface PaperProps {
    Title: string;
    children: React.ReactNode;
    id? : string
}

function Paper({ Title, children, id}: PaperProps) {
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        setTilt({ x: -y * 14, y: x * 14 });
    };

    const handleMouseEnter = () => setIsHovered(true);

    const handleMouseLeave = () => {
        setIsHovered(false);
        setTilt({ x: 0, y: 0 });
    };

    return (
        <div
            id={id}
            className="SinglePaper"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                transform: isHovered
                    ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.12)`
                    : 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)',
                transition: isHovered
                    ? 'transform 0.08s ease-out, filter 0.25s ease'
                    : 'transform 0.35s ease-out, filter 0.25s ease'
            }}
        >
            <img src={paper_img} className="ImgInPaper" alt="" />
            <div className="Paragraph">
                <h2 className="PaperTitle">{Title}</h2>
                <p className="PInPaper">{children}</p>
            </div>
        </div>
    );
}

export default Paper;
