import React from "react"

export default function App() {
    const [unreadMessages, setUnreadMessages] = React.useState(["a","b"])
    
    /**
     * Challenge:
     * Only display the <h1> below if there are unread messages
     */
    
    let text 
    if (unreadMessages.length ===0) {
        text = "You are all caught up!"
    } else if (unreadMessages.length === 1){
        text = "You have 1 unread message"
    } else{
        text = `You have ${unreadMessages.length} unread messages!`
    }
    return (
        <div>
            {/*
             (unreadMessages.length === 0) && (<h1>You are all caught up!</h1>)
            }
            {
             (unreadMessages.length === 1) && (<h1>You have 1 unread message</h1>)
            }
            {
             (unreadMessages.length > 1) && (<h1>You have {unreadMessages.length} unread messages!</h1>)
           
                       */  }


            {/*
            unreadMessages.length === 0 ? (<h1>You are all caught up!</h1>) 
            : unreadMessages.length === 1 ? (<h1>You have 1 unread message</h1>) 
            : (<h1>You have {unreadMessages.length} unread messages!</h1>)
           */ }

           <h1>{text}</h1>
        </div>
    )
}
