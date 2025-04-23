import { useNavigate } from 'react-router-dom';
import './ReadNowButton.css';

function ReadNowButton() {
  const navigate = useNavigate();

  return (
    <button className="button" onClick={() => navigate('/read-now')}>
      Read Now
    </button>
  );
}

export default ReadNowButton;
