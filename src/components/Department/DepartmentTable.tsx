// "use client";

// import { useEffect, useState } from "react";
// import { Department } from "./DepartmentForm";

// export default function DepartmentTable() {
//   const [departments, setDepartments] = useState<Department[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadDepartments = async () => {
//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/Department`);
//       if (!res.ok) throw new Error("Failed to load departments");
//       const data: Department[] = await res.json();
//       setDepartments(data || []);
//     } catch (err: any) {
//       setError(err.message || "Error fetching data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadDepartments();
//   }, []);

//   return (
//     <div className="mt-6 bg-white rounded shadow">
//       <div className="p-4 border-b flex justify-between items-center">
//         <strong>Departments</strong>
//         {loading && <span className="text-sm text-gray-500">Loading...</span>}
//       </div>

//       {error && <div className="p-2 text-red-600">{error}</div>}

//       <table className="w-full text-sm">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="text-left p-2">Name</th>
//             <th className="text-left p-2">Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {departments.length === 0 && !loading ? (
//             <tr>
//               <td colSpan={2} className="p-4 text-center text-gray-500">
//                 No departments yet.
//               </td>
//             </tr>
//           ) : (
//             departments.map((d, i) => (
//               <tr key={i} className="border-t">
//                 <td className="p-2">{d.departmentName}</td>
//                 <td
//                   className={`p-2 font-medium ${
//                     d.status === "Active" ? "text-green-600" : "text-red-600"
//                   }`}
//                 >
//                   {d.status}
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }
