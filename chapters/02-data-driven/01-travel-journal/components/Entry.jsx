/*export default function Entry() {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img className="main-image" src="https://scrimba.com/links/travel-journal-japan-image-url" alt="Japan" />
            </div>
            <div>
                <img src="./images/marker.png" alt="Location marker" />
                <span>Japan</span>
                <a href="https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu"> View on Google Maps </a>
                <h2>Mount Fuji</h2>
                <p>Jan, 2027 - Feb, 2027 </p>
                <p>Mount Fuji is Japan highest peak at 3,776 meters (12,388 feet), located about 100 kilometers southwest of Tokyo across Yamanashi and Shizuoka prefectures. The mountain is currently closed for the off-season, as the official climbing season runs from early July to early September (ending around September 10).</p>
            </div>
        </article>
    )
}
*/

export default function Entry(props) {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img 
                    className="main-image" 
                    src={props.img.src} 
                    alt={props.img.alt}
                />
            </div>
            <div className="info-container">
                <img 
                    className="marker" 
                    src="./images/marker.png" 
                    alt="Location marker" 
                />
                <span>{props.country}</span>
                <a href={props.googleMapsLink}> View on Google Maps </a>
                <h2>{props.title}</h2>
                <p>{props.dates} </p>
                <p>{props.text}</p>
            </div>
        </article>
    )
}