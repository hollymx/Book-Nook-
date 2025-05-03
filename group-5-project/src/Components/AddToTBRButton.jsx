import { useState } from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import './AddToTBRButton.css'; // Import the CSS file

const AddToTBRButton = ({ bookId, book, initialAdded = false, onAddToTBR }) => {
  const [isAdded, setIsAdded] = useState(initialAdded);
  const [isHovering, setIsHovering] = useState(false);

  const handleClick = () => {
    const newState = !isAdded;
    setIsAdded(newState);
    
    if (onAddToTBR) {
      onAddToTBR(bookId, book, newState);
    }
  };

  return (
    <button
      className={`tbr-button ${isAdded ? 'tbr-button-added' : 'tbr-button-default'}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      aria-label={isAdded ? "Remove from TBR" : "Add to TBR"}
    >
      <span className="tbr-button-content">
        {isAdded ? (
          <BookmarkCheck className="tbr-icon tbr-icon-added" />
        ) : (
          <Bookmark className="tbr-icon tbr-icon-default" />
        )}
        <span>
          {isAdded ? "Added to TBR" : "Add to TBR"}
        </span>
      </span>
    </button>
  );
};

export default AddToTBRButton;