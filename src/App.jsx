import React from 'react'
import ProfileCard from './ProfileCard'
import Alexa from './Images/Alexa.png'
import Cortana from './Images/Cortana.png'
import Siri from './Images/Siri.png'

function App() {
  

  return (
    <div>
      <section className="hero is-primary">
        <div className="hero-body">
          <p className="title">Personal Digital Assistence </p>
        </div>
      </section>

        <div className='container'>
        <section className='section'>
          <div className='columns'>
            <div className='column is-4'>
               <ProfileCard
                 name = {"Alexa"}
                 Con = {"Alexa is a virtual voice assistant developed by Amazon, used to control smart devices, provide information through voice commands."}
                 image= {Alexa}
                 />
            </div>
            <div className='column is-4'>
               <ProfileCard
                 name = {"Cortana"}
                 Con = {"Cortana is a virtual voice assistant developed by Microsoft that helps users with tasks and information."}
                 image ={Cortana}
                 />
            </div>
            <div className='column is-4'>
                <ProfileCard
                  name = {"Siri"}
                  Con = {"Siri is a voice assistant created by Apple that helps users perform tasks using voice commands."}
                  image = {Siri}
                  />    
            </div>
          </div>
        </section>
      </div>
     </div>
  )
}

export default App
