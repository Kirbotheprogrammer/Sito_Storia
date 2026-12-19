import "@/pages/PrisonSystem/components/Fifth_part/DonutDisplayer/Donut.css"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"

interface DonutDisplayerProps{
    value: number,
    color: string,
    children: React.ReactNode
}
function DonutDisplayer({value, color, children}:DonutDisplayerProps) {
    return (
        <div className="Donut">
            <div 
                className="donut-chart"
                style={{
                    background: `conic-gradient(${color} 0% ${value}%, #CBD5E1 ${value}% 100%)`
                }}
            >
                <h1 className="donut-value">~{value}%</h1>
            </div>
            <p><FormattedText content={children} /></p>
        </div>
    );
}

export default DonutDisplayer;
