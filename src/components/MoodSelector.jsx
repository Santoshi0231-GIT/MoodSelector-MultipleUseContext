import React, { useEffect, useState } from 'react'
import MoodButton from './MoodButton';
import MoodDisplay from './MoodDisplay';

 const moods=[
        {emoji:'😊',label:'Happy',key:'happy'},
         {emoji:'😐',label:'Neutral',key:'neutral'},
            
     {emoji:'😔',label:'Sad',key:'sad'},
     {emoji:'😠',label:'Angry',key:'angry'}
    ];
const MoodSelector = () => {
   const [selectedMood,setSelectedMood]=useState(null);

   //reload on refresh
   useEffect(()=>{
    if(selectedMood) {
        localStorage.setItem('userMood',JSON.stringify(selectedMood));}
        else{localStorage.removeItem('userMood')}
    },[selectedMood])

    const handleMoodSelect=(mood)=>{
        setSelectedMood(mood);
    }
  return (
  <>
  <div className='min-h-screen bg-gray-50 flex flex-col justify-self-center  p-4 px-3 py-3 '>

    <h1 className='text-3xl font-extrabold text-gray-700 mb-6 '>
        Emoji Mood selector
    </h1>

    <div>
        {/* Display emojis as rows in buttons */}
        {
            moods.map((mood)=>(
              < MoodButton 
              key={mood.key}
              mood={mood} 
              onSelect={handleMoodSelect}
              isSelected={selectedMood?.key === mood.key}></MoodButton>
            ))
        }
    </div>
    {selectedMood && <MoodDisplay selectedMood={selectedMood}></MoodDisplay>}
 
  </div>
  
  </>
  )
}

export default MoodSelector