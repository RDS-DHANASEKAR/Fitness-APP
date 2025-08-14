import React from 'react'

function Buttton(props) {
    const {text, func } = props
  return (
    <button 
  onClick={func} 
  className='px-8 mx-auto py-4 transform hover:scale-105 active:scale-95 transition-all duration-300 rounded-lg bg-gradient-to-r from-blue-800 to-indigo-600 text-white font-bold hover:from-blue-600 hover:to-indigo-700  shadow-lg hover:shadow-xl'
>
  <p>{text}</p>
</button>
  )
}

export default Buttton