import Sidebar from '../components/Sidebar/Sidebar'
import Topbar from '../components/Topbar/Topbar'
import Chatbot from '../components/Chatbot/Chatbot'
import UploadModal from '../components/UploadModal/UploadModal'
import { useState } from 'react'

function Dashboard() {

const [collapsed, setCollapsed] = useState(false)
const [uploadOpen, setUploadOpen] = useState(false)
    return ( 
        
        <div className="flex h-screen bg-gray-50">
<Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
<div className="flex-1 flex flex-col">
<Topbar onOpenUpload={() => setUploadOpen(true)} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
<main className="p-6 flex-1 overflow-hidden">
<div className="flex gap-6 h-full">
<section className="flex-1 flex flex-col">
<Chatbot />
</section>
</div>
</main>
</div>
<UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} />
</div>
     );
}

export default Dashboard;