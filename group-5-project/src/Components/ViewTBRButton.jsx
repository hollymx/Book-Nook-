import React from 'react'
import {useNavigate} from 'react-router-dom'
import {Button} from '@mui/material'

export default function ViewTBRButton({book}){
  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/tbr', {
      state: {
        book: {
          title: book.volumeInfo.title,
          author: book.volumeInfo.authors?.join(', '),
          image: book.volumeInfo.imageLinks?.thumbnail
        }
      }
    })
  }

  return (
    <Button variant="contained" color="primary" onClick={handleClick}>
      View TBR
    </Button>
  )
}
