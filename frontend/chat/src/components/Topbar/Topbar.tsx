type Props = { onOpenUpload: () => void; collapsed: boolean; onToggle: () => void }

export default function Topbar({ onOpenUpload}: Props) {
return (
<div className="flex items-center justify-between px-6 py-4 border-b bg-white">
<div className="flex items-center gap-4">
<input placeholder="Search..." className="px-3 py-2 rounded border w-64 text-sm" />
</div>


<div className="flex items-center gap-4">
<button onClick={onOpenUpload} className="bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 px-4 rounded-full text-sm font-semibold shadow">+ Add New Document</button>
<div className="flex items-center gap-3">
<div className="w-9 h-9 rounded-full bg-argPurple/10 flex items-center justify-center text-argPurple font-semibold">S</div>
</div>
</div>
</div>
)
}

