import React from 'react'

import {CheckSquare, Bell, Laptop} from 'lucide-react';

const AppFeatures = () => {

const appFeatures = [
    {
        icon: CheckSquare,
        title:'Task Management',
        description: 'Create, organize, and prioritize tasks with ease. Add due dates, categories, and notes so nothing slips through the cracks.'
    },
    {
        icon: Bell,
        title:'Reminders & Notifications',
        description: 'Stay on top of deadlines with customizable reminders that keep you focused and on schedule.'
    },
    {
        icon: Laptop,
        title:'Cross-Platform Syncing',
        description: 'Access your tasks anytime, anywhere. Your updates sync seamlessly across phone, tablet, and desktop.'
    }
]

  return (
    <div>

        <div className='app-features'>
            {
                appFeatures.map((features, index)=>{
                    const Icons= features.icon;
                    return(
                    <div className='feature-section'>
                    <div key={index}>
                        <Icons  className='icons'/>
                    </div>
                    <h2>
                        {features.title}
                    </h2>
                    <p>
                        {features.description}
                    </p>
                    </div>
                    );
                })
            }
        </div>
    </div>
  )
}

export default AppFeatures