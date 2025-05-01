// A reusable Button which when clicked will take the user to a different page.

// The labels can be changed i.e what we want the button to say and the 'to' can be changed. I.e the path we would like the user to go when it gets clicked. I.e from sign up page, to homepage page. 
// This one button can be used for any kind of button that we need if we want to take the user to a different page. 

import './Reusable-Button.css';

import { Link } from 'react-router-dom' // Importing the link from the react-router-dom. 

function Button({label, to, className}) { // Passing arguments through where label = Sign Up & to = 'take to homepage'
    return (
        <Link to={to}> 
            <button className="button">{label}</button> 
        </Link>
    );
}

export default Button;

/* Example paths we can use in our Screen pages that we make: 

<Button label="Sign Up" to="/signup" />
<Button label="Log In" to="/login" />
<Button label="Explore Books" to="/explore" />
<Button label="Go Home" to="/" />

*/