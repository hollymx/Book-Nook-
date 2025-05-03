import chilli from '../Assets/chilli pepper.png';
import './SpiceRating.css';


function SpiceRating({ level = 0, max = 5, onRate = () => {} }) {

    return (
        <div className="Spice-Rating">
            {Array.from({ length:max}).map((_, index) => (
                <img
                key={index}
                src={chilli}
                alt="chilli pepper"
                className={`chilli-pepper ${index < level ? 'active' : ''}`}

                onClick={() => onRate(index + 1)}
                style={{ cursor: 'pointer', width: '30px', marginRight: '4px'}}

                />
            ))}
        </div>
    );
}

export default SpiceRating;

/* function SpiceRating({ level = 0, max = 5 }) {  => Props: Level is how many chillis are active i.e lit up and max is the max number of chillis we want to include in the rating.

{Array.from({ length: max }) => creates an array with max number of elements which is listed as undefined for each element in the array.

map((_, index) => (
  <img
    key={index}
    src={chilli}
    alt="Chilli pepper"

    This loops through each element and for each element, it renders the chilli pepper image.

     className={`chilli-pepper ${index < level ? 'active' : ''}`} => This class name conditionally adds 'active' if the index is less than the level, so we know how many chillis to light up. */
