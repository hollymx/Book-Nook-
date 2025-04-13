import {useNavigate} from 'react-router-dom'; // A react router hook that allows us to navigate

import './BackButton.css';

import backIcon from 'C:\Users\Laura\Desktop\CFG-Group-5-Project\group-5-project\src\Assets\back button svg.png';

function BackButton() {
    const navigate = useNavigate(); // Navigate is a function provided by react

    return (
        <button className="back-button" onClick={() => navigate(-1)} aria-label="Go Back"> 
            <img src={backIcon} alt="" className="back-icon" />

        </button>
    );
}

export default BackButton;

/* Making a back button component that takes the user one page back. 

This onClick={() => navigate(-1)} takes the user one step back in their browsing.

aria-label="Go Back">  This is for accessibility purposes and will tell the screen reader what the button does. */

