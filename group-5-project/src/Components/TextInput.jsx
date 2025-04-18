import './TextInput.css';


function TextInput({label, name, type = 'text', value, onChange, placeholder, onEnter}) {

    function handleKeyDown(e) {
        if (e.key === 'Enter' && onEnter) {
            onEnter()
        }
    }
    
    return (
        <div className="input-group cta-button">
            <label htmlFor={name} className="input=label"> {label} </label>
            <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="input-field"
            />

             </div>
    );

}

export default TextInput;


/* A custom, reusable component that creates a Text input box. can be used in log in forms, sign up forms, edit profile pages, anywhere a user types something.
Using the following props:
- label: The text shown above the input (e.g Name)
- Name: used to identify the input (i.e email)
- Type: The type of input, will default to text.
- value: The current text inside the box (linked to react state)
- onChange: Updates the state when the user types
- Placeholder: Grey text inside the box when it's empty

<div className="input-group">  => A wrapper for styling and layout
<label htmlFor={name}  => Links the label to the input box


The input:

type ={type} => This could be "text", "email" or "password" etc
id and name => Used to identify the field in forms
value = {value} => binds it to the react state
onchange = {onChange} => Updates the state as the user types
placeholder => Optional helper text inside the box when it's empty
className="input-field" => for custom CSS styling */

