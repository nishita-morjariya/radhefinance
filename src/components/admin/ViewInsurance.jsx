import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function ViewInsurance() {

  const navigate = useNavigate();
  const [data,setData] = useState([]);
  const [search,setSearch] = useState("");

  const loadData = async () => {
    try{
      const res = await fetch("http://localhost:5000/api/lifeinsurance");
      const result = await res.json();
      setData(result);
    }
    catch{
      Swal.fire("Error","Unable to fetch records","error");
    }
  };

  useEffect(()=>{
    loadData();
  },[]);

  const deleteInsurance = (id)=>{
    Swal.fire({
      title:"Delete Insurance?",
      icon:"warning",
      showCancelButton:true
    }).then(async(result)=>{
      if(result.isConfirmed){

        await fetch(`http://localhost:5000/api/lifeinsurance/${id}`,{
          method:"DELETE"
        });

        Swal.fire("Deleted!","Record removed","success");
        loadData();
      }
    });
  };

  const filtered = data.filter(item =>
    Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold text-center text-blue-900 mb-6">
        Insurance Records
      </h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search user / email / company"
          className="border p-3 rounded-lg w-1/2"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto bg-white shadow rounded-lg">

        <table className="min-w-full text-center">

          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Email</th>
              <th className="p-3">Company</th>
              <th className="p-3">Policy</th>
              <th className="p-3">Sum</th>
              <th className="p-3">Premium</th>
              <th className="p-3">Documents</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>

            {filtered.map(item=>(
              <tr key={item._id} className="border-b hover:bg-gray-50">

                <td className="p-3">{item.userName}</td>
                <td className="p-3">{item.emailId}</td>
                <td className="p-3">{item.companyName}</td>
                <td className="p-3">{item.policyName}</td>
                <td className="p-3">₹{item.sumInsurance}</td>
                <td className="p-3">₹{item.premiumAmount}</td>

                <td className="p-3 space-x-2">

                  {item.documents?.panCard && (
                    <a
                      href={item.documents.panCard}
                      target="_blank"
                      className="text-blue-600 underline"
                    >
                      PAN
                    </a>
                  )}

                  {item.documents?.aadharCard && (
                    <a
                      href={item.documents.aadharCard}
                      target="_blank"
                      className="text-green-600 underline"
                    >
                      Aadhaar
                    </a>
                  )}

                  {item.documents?.chequeCopy && (
                    <a
                      href={item.documents.chequeCopy}
                      target="_blank"
                      className="text-purple-600 underline"
                    >
                      Cheque
                    </a>
                  )}

                </td>

                <td className="p-3 space-x-2">

                  <button
                    onClick={()=>navigate(`/admin/editinsurance/${item._id}`)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={()=>deleteInsurance(item._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}