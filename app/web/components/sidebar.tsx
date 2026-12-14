const Sidebar = () => {
  return (
    <aside className="h-170 w-22 bg-linear-to-b from-[#0F172A]/30 to-[#999999]/30 backdrop-blur-xl rounded-xl border-2 border-white/10 shadow-inner mx-20 pt-3">
      <div className="w-full">
        <img src="n1vora_icon.svg" alt="n1vora_icon"/>
      </div>
      <div className="flex flex-col items-center mt-18 space-y-14">
        <div>
          <img src="icons/home_icon.svg" alt="home" width={22} className="opacity-80"/>
        </div>
        <div>
          <img src="icons/plan_icon.svg" alt="plan" width={26} className="opacity-80"/>
        </div>
        <div>
          <img src="icons/habits_icon.svg" alt="habits" width={24} className="opacity-80"/>
        </div>
        <div>
          <img src="icons/journal_icon.svg" alt="journal" width={24} className="opacity-80"/>
        </div>
        <div className="mt-27">
          <img src="icons/settings_icon.svg" alt="settings" width={50} className="opacity-80"/>
        </div>
      </div>
      

    </aside>
  )
}

export default Sidebar