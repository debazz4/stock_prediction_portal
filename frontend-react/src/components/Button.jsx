import React from 'react'
import { Link } from 'react-router-dom'

const Button = (props) => {
  if (props.onClick) {
    return (
      <>
        <button className={props.className} onClick={props.onClick}>
            {props.text}
        </button>
      </>
    )
  }

  return (
    <>
        <Link to={props.url} className={props.className}>
            {props.text}
        </Link>
    </>
  )
}

export default Button