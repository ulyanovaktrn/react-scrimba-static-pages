function Entry(props) {
    return (
        <article className="place-card">
            <div className="place-img-container">
                <img className="place-img" src={props.img.src} alt={props.img.alt} />
            </div>
            <div className="place-card-content">
                <div className="place-card-header">
                    <img className="marker-ico" src="src/assets/marker.svg" alt="Marker icon" />
                    <span className="country-name">{props.country}</span>
                    <a 
                        className="maps-link" 
                        href={props.googleMapsLink}
                        target="_blank"
                    >
                        View on Google Maps
                    </a>
                </div>
                <h1 className="place-title">{props.title}</h1>
                <p className="date">{props.dates}</p>
                <p className="place-description">{props.text}</p>
            </div>
        </article>
    )
}

export {Entry}