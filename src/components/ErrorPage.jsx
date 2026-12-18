import React from 'react'
import {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
function ErrorPage() {
  const navigate=useNavigate();
  return (
    <div>
      <h1>404 page not found</h1>
      <button onClick={()=>{navigate("/")}}>Go Back</button>
    </div>
  )
}

export default ErrorPage
