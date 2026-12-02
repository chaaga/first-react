export default function Joke(props) {
    console.log(props)
    return (
        <article className="joke-card">
            <h3 className="joke-setup">Setup: {props.setup || "N/A"}</h3>
            <h3 className="joke-punchline">Punchline: {props.punchline || "N/A"}</h3>
            <hr/>
        </article>
    )
}

