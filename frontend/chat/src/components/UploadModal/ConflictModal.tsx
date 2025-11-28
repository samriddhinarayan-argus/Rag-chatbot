// import { useState } from "react";

// type Props = {
//   open: boolean;
//   oldFile: string;          
//   newFile: string;            
//   onClose: () => void;
//   onResolved: (msg: string) => void;
// };

// export default function ConflictModal({
//   open,
//   oldFile,
//   newFile,
//   onClose,
//   onResolved,
// }: Props) {
//   const [loading, setLoading] = useState(false);

//   if (!open) return null;

//   // 🔥 URL to view the old file (served from fastAPI)
//   const oldFileUrl = `http://127.0.0.1:8000/docs/files/${oldFile}`;
  
//   const handleReplace = async () => {
//     setLoading(true);

//     const fd = new FormData();
//     fd.append("filename", oldFile);
//     const res_del = await fetch("http://127.0.0.1:8000/docs/delete", {
        
//       method: "POST",
//       body:fd
//     }
//     );
//     console.log(res_del);
    

//     const fd_upload = new FormData()
//     fd_upload.append("filename",newFile)

//     const res_upload = await fetch("http://127.0.0.1:8000/docs/upload", {
//       method: "POST",
//       body: fd_upload,
//     });

//     console.log(res_upload)

//     const data = await res_del.json();
//     onResolved(data.msg || "File replaced successfully.");
//   };

//   const handleUploadSeparate = async () => {
//     setLoading(true);

//     const fd = new FormData();
//     fd.append("filename", newFile);

//     const res = await fetch("http://127.0.0.1:8000/docs/upload", {
//       method: "POST",
//       body: fd,
//     });

//     const data = await res.json();
//     onResolved(data.msg || "Uploaded as separate document.");
//   };

//   return (
//     <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40">
//       <div className="bg-white rounded-lg shadow p-6 w-full max-w-3xl">

//         {/* --- Header --- */}
//         <h3 className="text-lg font-semibold mb-4 text-red-600">
//           Similar Policy Found
//         </h3>

//         {/* --- Old File Viewer --- */}
//         <div className="mb-4">
//           <p className="text-gray-700 font-medium mb-2">
//             Existing Document:
//           </p>

//           <div className="border rounded-lg overflow-hidden h-[300px] shadow">
//             <iframe
//               src={oldFileUrl}
//               title="Existing Document"
//               className="w-full h-full"
//             />
//           </div>

//           <p className="mt-2 text-sm text-gray-500">
//             File name: <span className="font-semibold">{oldFile}</span>
//           </p>
//         </div>

//         {/* --- Options --- */}
//         <div className="flex items-center gap-3 mt-6">

//           <button
//             className="px-4 py-2 bg-red-600 text-white rounded"
//             onClick={handleReplace}
//             disabled={loading}
//           >
//             Replace Existing
//           </button>

//           <button
//             className="px-4 py-2 bg-blue-600 text-white rounded"
//             onClick={handleUploadSeparate}
//             disabled={loading}
//           >
//             Upload as New
//           </button>

//           <button
//             className="ml-auto px-4 py-2 border rounded"
//             onClick={onClose}
//             disabled={loading}
//           >
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useConflict } from "./ConflictService";

type Props = {
  open: boolean;
  oldFile: string;
  newFile: string;
  onClose: () => void;
  onResolved: (msg: string) => void;
};

export default function ConflictModal({
  open,
  oldFile,
  newFile,
  onClose,
  onResolved,
}: Props) {
  const { loading, oldFileUrl, replaceExisting, uploadSeparate } =
    useConflict(oldFile, newFile, onResolved);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg shadow p-6 w-full max-w-3xl">

        <h3 className="text-lg font-semibold mb-4 text-red-600">
          Similar Policy Found
        </h3>

        <div className="mb-4">
          <p className="text-gray-700 font-medium mb-2">Existing Document:</p>

          <div className="border rounded-lg overflow-hidden h-[300px] shadow">
            <iframe
              src={oldFileUrl}
              title="Existing Document"
              className="w-full h-full"
            />
          </div>

          <p className="mt-2 text-sm text-gray-500">
            File name: <span className="font-semibold">{oldFile}</span>
          </p>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button
            className="px-4 py-2 bg-red-600 text-white rounded"
            onClick={replaceExisting}
            disabled={loading}
          >
            Replace Existing
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={uploadSeparate}
            disabled={loading}
          >
            Upload as New
          </button>

          <button
            className="ml-auto px-4 py-2 border rounded"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
