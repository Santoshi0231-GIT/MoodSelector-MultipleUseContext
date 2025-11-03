import React from 'react'

const MoodButton = ({mood,isSelected,onSelect}) => {
  return (
   <>
<button onClick={()=>onSelect(mood)}
    aria-label={`Select ${mood.label}mood`}
    
    className='p-4 cursor-pointer rounded-full text-3xl transition-all duration-100 hover:shadow-xl active:scale-95 
   
   ${
    
   isSelected
   ?"bg-indigo-500 ring-4 ring-indigo-300 transform scale-110 text-white " 
   :"bg-gray-200 hover:bg-gray-300 text-gray-800 hover"}
   
   
   '>
     {mood.emoji}
   </button>


   </>

  )
}

export default MoodButton