import React from "react"
import padsData from "./pads"
import Pad from "./Pad"

export default function App() {
    const [pads, setPads] = React.useState(padsData)


    function toggle(id) {
        console.log("button clicked")
        setPads(previousPads => previousPads.map(pad => (pad.id == id ? {...pad, on:!pad.on}: pad)))
    }

    const buttonElements = pads.map(pad => (
        <Pad
            key={pad.id}
            id={pad.id}
            color={pad.color}
            on={pad.on}
            toggle={toggle}
        />
    ))

    return (
        <main>
            <div className="pad-container">
                {buttonElements}
            </div>
        </main>
    )
}
