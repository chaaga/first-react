import React from "react"


export default function Joke(props) {
    const [isShown, setIsShown] = React.useState(false)

    function showPunchline() {
        setIsShown(previousValue => !previousValue)
    }

    return (
        <>
            {props.setup && <p className="setup">Setup: {props.setup}</p>}

            {isShown && (
                props.punchline
                    ? <p className="punchline">Punchline: {props.punchline}</p>
                    : <p className="punchline">No punchline</p>
            )}
            
            <button className="value" onClick={showPunchline}>
                {isShown ? "Hide punchline" : "Show punchline"}
            </button>
            <hr />
        </>
    )
}