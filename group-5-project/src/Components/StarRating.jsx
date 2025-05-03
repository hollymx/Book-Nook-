import React, {useState} from 'react'
import StarRateIcon from '@mui/icons-material/StarRate';
import './StarRating.css'

function StarRating ({rating, setRating }) { // initally 0 and can be altered and prop notifies parent
    const [hovered, setHovered] = useState(0); // hovering function 
    const stars = [1, 2, 3, 4, 5] //

    return (
            <div className="star-rating">
                {stars.map((star) => (
                    <StarRateIcon
                    key={`star ${star <= (hovered || rating) ? 'star-filled' : ''}`}
                    onMouseEnter = {() => setHovered(star)}
                    onMouseLeave = {() => setHovered(0)}
                    onClick = {() => setRating(star)}
                    />
                ))}
            </div>
    );
}

export default StarRating;

//npm install @mui/material @emotion/react @emotion/styled
//npm install @mui/icons-material