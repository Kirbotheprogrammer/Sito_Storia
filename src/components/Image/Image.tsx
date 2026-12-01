import { useState } from "react"
import "./img.css"

interface Img_srcProps{
    img: string,
    alt: string
}

function Image({ img, alt = "" }: Img_srcProps) {
    const [active, setActive] = useState(true);

    return (
        <>
            <img
                className="SingleImg-Wrap"
                id={active ? "active" : "inactive"}
                src={img}
                alt={alt}
                onClick={() => setActive(false)}
            />

            <div className="Wrapper-Giant" id={active ? "inactive" : "active"}>
                <div className="topbar-Image" onClick={() => setActive(true)}>
                    <p>X</p>
                </div>
                <img src={img} alt={alt} />
                <div className="downbar-Image">
                    <p>{alt}</p>
                </div>
            </div>
        </>
    );
}

export default Image



