import { createRoot } from "react-dom/client"
import { createElement } from "react"

const root = createRoot(document.getElementById("root"))
console.log(<h1>Inside console.log</h1>)
root.render(
    <main>
        <img width="40px" src="react-logo.png" alt="React Logo"/>
        <h1 className="header">Fun Facts About React!</h1>
        <ul>
            <li>Was first released in 2013</li>
            <li>Is maintained by Meta (formerly Facebook)</li>
            <li>Has a large and active community</li>
        </ul>
    </main>
)

/*
Challenge: Starting from scratch, build and render the 
HTML for our section project. Check the Google slide for 
what you're trying to build.

We'll be adding more styling to it later.

Hints:
* The React logo is a file in the project tree, so you can
  access it by using `src="react-logo.png"` in your image
  element
* You can also set the `width` attribute of the image element
  just like in HTML. In the slide, I have it set to 40px
 */