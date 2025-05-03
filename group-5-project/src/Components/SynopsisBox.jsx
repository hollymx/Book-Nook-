/*This component fetches the description from the API data and styles it in its own box. The box can be expanded to read more or collapsed to show less*/

import React, {useState} from 'react'
import {useLocation} from 'react-router-dom'
import './SynopsisBox.css'
import AddToTBRButton from './AddToTBRButton'

function SynopsisBox({ description }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const location = useLocation()
  const {book} = location.state || {}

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
    <AddToTBRButton
  />
    </div>
  </div>
)
}

export default SynopsisBox