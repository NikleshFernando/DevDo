'use client';

import Image from "next/image"
import { useState } from "react"

const Sidebar = () => {

  const [active,setActive] = useState("home");

  const items = [
    {id:"home",label:"Home",icon:"icons/home_icon.svg",size:22},
    {id:"plan",label:"Plan",icon:"icons/plan_icon.svg",size:26},
    {id:"habits",label:"Habits",icon:"icons/habits_icon.svg",size:24},
    {id:"journal",label:"Journal",icon:"icons/journal_icon.svg",size:24},
  ]

  const settings = {id:"settings",label:"Settings",icon:"icons/settings_icon.svg",size:50}


  return (
    <aside className="h-170 w-22 bg-linear-to-b from-[#0F172A]/30 to-[#999999]/30 backdrop-blur-xl rounded-xl border-2 border-white/10 shadow-inner mx-20 pt-3">
      <div className="w-full">
        <img src="n1vora_icon.svg" alt="n1vora_icon"/>
      </div>

      <div className="flex flex-col items-center space-y-10 justify-center mt-17">
        {items.map((item)=>{
          return (
            <button key={item.id} 
                 className={`transition-all duration-300 ease-out cursor-pointer h-10 w-10 flex items-center justify-center rounded-xl
                    ${active == item.id ? "bg-linear-to-br from-[#6366F1] to-[#14B8A6]  scale-110" : "hover:bg-white/5 hover:scale-105"}
                  `}
                  onClick={()=>setActive(item.id)}
            >
              <Image 
                src={item.icon} alt={item.label} height={item.size} width={item.size}
              />
            </button>
          )
        })}
        <div className="flex mt-26">
          <Image src={settings.icon} alt={settings.label} height={settings.size} width={settings.size}/>
        </div>
      </div>
      

      

    </aside>
  )
}

export default Sidebar