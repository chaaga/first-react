import starFilled from "./images/star-filled.png"
import starEmpty from "./images/star-empty.png"

export default function Star(props) {
    const starIcon = props.isFilled ? starFilled : starEmpty

    return (
        <button
            onClick={props.handleClick}
            aria-pressed={props.isFilled}
            aria-label={props.isFilled ? "Remove from favorites" : "Add to favorites"}
            className="favorite-button"
            type="button"
        >
            <img
                src={starIcon}
                alt={props.isFilled ? "Filled star icon" : "Empty star icon"}
                className="favorite"
            />
        </button>
    )
}