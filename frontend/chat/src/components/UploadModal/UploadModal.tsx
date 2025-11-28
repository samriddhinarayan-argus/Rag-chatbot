// import { useEffect, useState } from "react";
// import ConflictModal from "./ConflictModal";
// import toast from 'react-hot-toast';

// type Props = { open: boolean; onClose: () => void };

// export default function UploadModal({ open, onClose }: Props) {
//   const [file, setFile] = useState<File | null>(null);
//   const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
//   const [uploading, setUploading] = useState(false);
//   const [conflict, setConflict] = useState<{ oldFile: string ; newFile:string} | null>(null);

  
//   useEffect(() => {
//     if (!status) return;

//     if (status.ok) toast.success(status.msg);
//     else toast.error(status.msg);

//     onClose(); // trigger close
//   }, [status]);
  
//   useEffect(() => {
//     if (!open) {
//       setFile(null);
//       setStatus(null);
//       setUploading(false);
//       setConflict(null);
//     }
//   }, [open]);

//   if (!open) return null;

//   const handleSubmit = async () => {
//     if (!file) {
//       setStatus({ ok: false, msg: "Please choose a file" });
//       return;
//     }

//     setUploading(true);
//     setStatus(null);

//     try {
//       const fd = new FormData();
//       fd.append("file", file);

//       const res = await fetch("http://127.0.0.1:8000/docs/", {
//         method: "POST",
//         body: fd,
//       });

//       const data = await res.json();
//       console.log("Upload response:", data);

//       const expected = file.name + " added to vector store";
//       console.log("exp:",expected)
//       // console.log("msg:",data.msg)
//       // ✅ CASE 1: File uploaded normally
//       if (data.msg === expected) {
//         setStatus({ ok: true, msg: "File uploaded successfully" });
//       }
//       // ❗ CASE 2: Conflict — backend returns old file name
//       else if (data.conflict && data.msg !== expected) {
//         setConflict({ oldFile: data.conflict ,newFile : data.current}); // 👈 open conflict modal
//       }
//     } catch (err: any) {
//       setStatus({ ok: false, msg: err.message || "Upload failed" });
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <>
//       {/* Main Upload Modal */}
//       <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
//         <div className="bg-white rounded-lg shadow p-6 max-w-2xl">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="text-lg font-semibold">Upload Policy Document</h3>
//             <button onClick={onClose} className="text-gray-500">
//               ✕
//             </button>
//           </div>

//           <div className="space-y-4">
//             <div>
//               <input
//                 type="file"
//                 accept=".pdf,.docx"
//                 onChange={(e) => setFile(e.target.files?.[0] ?? null)}
//               />
//               {file && (
//                 <div className="text-sm text-gray-500 mt-1">
//                   Selected: {file.name}
//                 </div>
//               )}
//             </div>

//             <div className="flex items-center gap-3">
//               <button
//                 className="px-4 py-2 bg-argPurple text-white rounded"
//                 onClick={handleSubmit}
//                 disabled={uploading}
//               >
//                 {uploading ? "Uploading..." : "Upload"}
//               </button>

//               <button className="px-4 py-2 border rounded" onClick={onClose} disabled={uploading}>
//                 Cancel
//               </button>

//               {/* {status && (
//                 status.ok ?  toast.success({status.msg}) : toast.error({status.msg})
//                 // <div
//                 //   className={`ml-4 p-2 rounded ${
//                 //     status.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
//                 //   }`}
//                 // >
//                 //   {status.msg}
//                 // </div>
//               )} */}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Conflict Modal */}
//       {conflict && file && (
//         <ConflictModal
//           open={true}
//           oldFile={conflict.oldFile}
//           newFile={conflict.newFile}
//           onClose={() => setConflict(null)}
//           onResolved={(msg) => {
//             setStatus({ ok: true, msg });
//             setConflict(null);
//           }}
//         />
//       )}
      
//     </>
//   );
// }

import { useEffect } from "react";
import ConflictModal from "./ConflictModal";
import { useUpload } from "./UploadService";

type Props = { open: boolean; onClose: () => void };

export default function UploadModal({ open, onClose }: Props) {
  const {
    file,
    setFile,
    status,
    uploading,
    conflict,
    setConflict,
    handleUpload,
    reset,
    setStatus
  } = useUpload(onClose);

    useEffect(() => {
    if (!status) return;

    // if (status.ok) toast.success(status.msg);
    // else toast.error(status.msg);

    onClose(); // trigger close
  }, [status]);

  // Cleanup when modal closes
  useEffect(() => {
    if (!open) reset();
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="bg-white rounded-lg shadow p-6 max-w-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Upload Policy Document</h3>
            <button onClick={onClose} className="text-gray-500">✕</button>
          </div>

          <div className="space-y-4">
            <div>
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />

              {file && (
                <div className="text-sm text-gray-500 mt-1">
                  Selected: {file.name}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                className="px-4 py-2 bg-argPurple text-white rounded"
                onClick={handleUpload}
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Upload"}
              </button>

              <button className="px-4 py-2 border rounded" onClick={onClose} disabled={uploading}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Conflict Modal */}
      {conflict && file && (
        <ConflictModal
          open={true}
          oldFile={conflict.oldFile}
          newFile={conflict.newFile}
          onClose={() => setConflict(null)}
          onResolved={(msg) => {
            setConflict(null);
            setStatus({ ok: true, msg });
            // toast.success(msg);
          }}
        />
      )}
    </>
  );
}
