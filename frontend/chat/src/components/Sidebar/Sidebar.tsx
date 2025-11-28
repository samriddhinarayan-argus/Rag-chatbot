import SidebarItem from './SidebarItem'

type Props = {
collapsed: boolean
onToggle: () => void
}

export default function Sidebar({ collapsed, onToggle }: Props) {
return (
<div className={`bg-white border-r h-full transition-all duration-200 ${collapsed ? 'w-20' : 'w-42'}`}>
<div className="flex flex-col h-full">
<div className="flex items-center gap-3 px-2 py-4 mt-4">
{collapsed ? <div className="text-md mr-3 font-bold text-argPurple">argusoft</div> : <div className="text-2xl pl-5 font-bold text-argPurple">argusoft</div>}
</div>

<nav className="flex-1 px-2 py-4">
<SidebarItem collapsed={collapsed} icon="home">Dashboard</SidebarItem>
{/* <SidebarItem collapsed={collapsed} icon="doc">Policy</SidebarItem> */}
<SidebarItem collapsed={collapsed} icon="calendar">Attendance</SidebarItem>
<SidebarItem collapsed={collapsed} icon="chat" active>Chatbot</SidebarItem>
<SidebarItem collapsed={collapsed} icon="settings">Settings</SidebarItem>
</nav>


<div className="p-3 border-t">
<button onClick={onToggle} className="w-full py-2 rounded-lg bg-gray-100 hover:bg-gray-200">{collapsed ? '➤' : '◀ Collapse'}</button>
</div>
</div>
</div>
)
}

