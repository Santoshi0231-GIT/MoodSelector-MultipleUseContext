import React from 'react'

const MoodDisplay = ({selectedMood}) => {
    
  return (
     <div>



        <p className='mt-2 px-2 text-2xl '>You are feeling:
            <span className='font-extrabold'>
              {selectedMood.label}
            </span>

        </p>
     </div>
     
  )
}

export default MoodDisplay