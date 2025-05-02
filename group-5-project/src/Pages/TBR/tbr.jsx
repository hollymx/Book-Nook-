import React from 'react'
import {useLocation, Link} from 'react-router-dom'
import {Box, Typography, Button} from '@mui/material'
import ReadingGoalsChart from '../../Components/ReadingGoalsChart'

export default function TBRPage() {
  const location = useLocation()
  const {book} = location.state || {}
}

if (!book) {
  return <Typography> No book data found.</Typography>
}

return (
  <Box sx={{padding: 4, textAlign: 'center'}}>
    <Typography variant="h5" gutterBottom>
      Successfully added to TBR!
    </Typography>

    <Box sx={{marginY:4}}>
      {book.image && (
        <img
        src={book.image}
        alt = {book.title}
        style={{maxWidth:'200px', borderRadius:'8px'}}
        />
      )}
      <Typography variant="h6" sx={{marginTop:2}}>
        {book.title}
      </Typography>
      <Typography variant="subtitle1"></Typography>
    </Box>

    <Button
      component={Link}
      to="/tbr"
      variant="contained"
      color="primary"
      >
        View my TBR
      </Button>

      <Box sx={{marginTop:6}}>
        <ReadingGoalsChart />
      </Box>
  </Box>
)