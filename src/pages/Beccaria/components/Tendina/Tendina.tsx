import { useState } from 'react';
import '@/pages/Beccaria/components/Tendina/Tendina.css';

interface TendinaProps {
    number: string;
    Title: String;
    children?: React.ReactNode;
}

export function Tendina({ number, Title, children }: TendinaProps) {
    const [active, setActive] = useState(false);

    return (
        <div className="Tendina">
            <button type="button" onClick={() => setActive(!active)}>
                <div>
                    <p>Capitolo {number}</p>
                    <p>{Title}</p>
                </div>

                <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                        flexShrink: 0,
                        transform: active ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease'
                    }}
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>

            <div className={`tendina-wrapper ${active ? 'active' : ''}`}>
                <div className="tendina-content">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Tendina;