import { useNavigate } from 'react-router-dom';
import './ReadNowButton.css';

function ReadNowButton() {
  const navigate = useNavigate();

  return (
    <button className="button" onClick={() => navigate(`/read-now/book/`)} aria-label="Read Now"> 
      Read Now
    </button>
  );
}

export default ReadNowButton;

/*read now button component that takes the user to a read now page. 

This onClick={() => navigate('/read-now)} takes the user to the page for that book.

aria-label="is for accessibility. */