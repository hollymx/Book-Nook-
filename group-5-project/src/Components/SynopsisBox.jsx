import React, {useState} from 'react'
import './SynopsisBox.css'
import AddToTBRButton from './AddToTBRButton'

function SynopsisBox({ description }) {
  const [isExpanded, setIsExpanded] = useState(false)

if (!description) {
  return <p>No synopsis available.</p>
}

const toggleExpanded = () => {
  setIsExpanded(!isExpanded)
}

const preview = description.slice(0, 150)

return (
  <div className='synopsis'>
    <p>
      {isExpanded ? description : `${preview}...`}
    </p>
    <button onClick={toggleExpanded} className='toggle-button'>
      {isExpanded ? 'Show less' : 'Read more'}
    </button>
    <div className="add-to-tbr-container">
    <AddToTBRButton />
    </div>
  </div>
)
}

export default SynopsisBox