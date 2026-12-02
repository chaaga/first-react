import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  /**
   * Challenge: grab the employment status from the form and log it
   * to the console. (Remember to select one of the radios before submitting)
   * 
   * Note: This won't work the way you might expect quite yet!
   */

  function signUp1(formData) {
    const email = formData.get("email")
    const password = formData.get("password")
    const empStatus = formData.get("employmentStatus")
    const diets = formData.getAll("diets")
    console.log("Password:"+password)
    console.log(empStatus)
    console.log("Diets:"+diets)
  }

  function signU2p(formData) {
    for (const [fieldName, value] of formData.entries()) {
        console.log(fieldName, value)
    }
}
  function signUp(formData) {
    const formValues = Object.fromEntries(formData.entries()) //it can't get the list
    const diets = formData.getAll("diets")

}
  return (
    <section>
      <h1>Signup form</h1>
      <form action={signUp}>

        <label htmlFor="email">Email:</label>
        <input id="email" defaultValue="joe@schmoe.com" type="email" name="email" placeholder="joe@schmoe.com" />

        <label htmlFor="password">Password:</label>
        <input id="password" defaultValue="password123" type="password" name="password" />

        <label htmlFor="description">Description:</label>
        <textarea id="description" name="description" defaultValue="This is a description"></textarea>

        <fieldset>
          <legend>Employment Status:</legend>
          <label>
            <input type="radio" name="employmentStatus"  value="unemployed" />
            Unemployed
        </label>
          <label>
            <input type="radio" name="employmentStatus"  value="part-time" />
            Part-time
        </label>
          <label>
            <input type="radio" name="employmentStatus" defaultChecked={true} value="full-time" />
            Full-time
        </label>
        </fieldset>
        <fieldset>
          <legend>Dietary Restrictions:</legend>
          <label>
            <input type="checkbox" name="diets"  value="Vegetarian" />
            Vegetarian
        </label>
          <label>
            <input type="checkbox" name="diets"  value="No-Dairy" />
            No-Dairy
        </label>
          <label>
            <input type="checkbox" name="diets" defaultChecked={true} value="Gluten-free" />
            Gluten-free
        </label>
        </fieldset>

        <label htmlFor="favColor">What's your favorite color?</label>
        <select id="favColor" name="favColor" defaultValue="" required>
            <option value="" disabled>-- Choose a color --</option>
            <option value="red">Red</option>
            <option  value="yellow">Yellow</option>
            <option  value="green">Green</option>
        </select>

        <button>Submit</button>

      </form>
    </section>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);