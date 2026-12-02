/**
 * Challenge:
 * - Create a Contact component in another file
 * - Move one of the contact card articles below into that file
 * - import and render 4 instances of that contact card
 *     - Think ahead: what's the problem with doing it this way?
 */
import Contact from "./Contact"

export default function App() {
    return (
        <div className="contacts">
            <Contact
                img="./images/mr-whiskerson.png"
                name="Mr. Whiskerson"
                phone="(212) 555-1234"
                email="mr.whiskaz@catnap.meow"
                />
            <Contact 
                img ="./images/fluffykins.png"
                name="Fluffykins"
                phone="(212) 555-2345"
                email="fluff@me.com"
            />
            <Contact 
                img ="./images/felix.png"
                name="Felix"
                phone="(212) 555-5678"
                email="felix@me.com"                
            />
            <Contact 
                img ="./images/pumpkin.png"
                name="Pumpkin"
                phone="(212) 444-2345"
                email="pumpkin@me.com"            
            />
        </div>
     )
}

