import React from 'react'


type Props = {
children: React.ReactNode
collapsed: boolean
icon: 'home' | 'doc' | 'calendar' | 'chat' | 'settings'
active?: boolean
}


function Icon({ name }: { name: Props['icon'] }) {
const base = 'w-6 h-6 stroke-2'
switch (name) {
case 'home':
return (
<svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 11.5L12 4l9 7.5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 21h14a1 1 0 0 0 1-1v-8.5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 21V13h6v8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
)
case 'doc':
return (<svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 2v6h6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>)
case 'calendar':
return (<svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 3v4M8 3v4M3 11h18" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>)
case 'chat':
return (<svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>)
case 'settings':
return (<svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06A2 2 0 0 1 2.27 18.9l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82L4.4 5.27A2 2 0 0 1 7.23 2.44l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V2a2 2 0 0 1 4 0v.09c0 .6.4 1.12 1 1.51h.12a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.6 0 1.12.4 1.51 1h.09a2 2 0 0 1 0 4h-.09c-.39.6-.9 1-1.51 1v.5a1.65 1.65 0 0 0 .33 1.82z" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>)
default:
return null
}
}


export default function SidebarItem({ children, collapsed, icon, active }: Props) {
return (
<button className={`w-full flex items-center gap-3 py-3 px-4 rounded-md hover:bg-gray-50 ${active ? 'bg-gradient-to-r from-purple-50 to-white font-semibold' : ''}`}>
<div className="text-argPurple">
<Icon name={icon} />
</div>
{!collapsed && <span className="text-sm text-gray-700">{children}</span>}
</button>
)
}