import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminDashboard = () => {

  const navigate = useNavigate();

  const [pickups, setPickups] = useState([]);
  const [users, setUsers] = useState([]);

const urgentRequests = pickups.filter((item) => {
  const days =
    (Date.now() - new Date(item.createdAt)) /
    (1000 * 60 * 60 * 24);

  return days > 7;
});
const getPriority = (createdAt) => {
  const days =
    (Date.now() - new Date(createdAt)) /
    (1000 * 60 * 60 * 24);

  if (days > 14) return "🚨 Critical";
  if (days > 7) return "⚠️ Warning";
  return "✅ Normal";
};

  useEffect(() => {

    const role = localStorage.getItem("role");

    if (role !== "admin") {
      alert("Access Denied");
      navigate("/login");
      return;
    }

    fetchPickups();
    fetchUsers();

  }, []);


  const fetchPickups = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/pickups",
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      setPickups(res.data);

    } catch(error){

      console.log(error);

    }

  };


  const fetchUsers = async () => {

    try {

      const token = localStorage.getItem("token");

      const userRes = await axios.get(
        "http://localhost:5000/api/users",
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );


      setUsers(userRes.data);


    } catch(error){

      console.log(error);

    }

  };



  const updateStatus = async(id,status)=>{

    try{

      const token = localStorage.getItem("token");


      await axios.put(

        `http://localhost:5000/api/pickups/${id}`,

        {
          status
        },

        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }

      );


      fetchPickups();


    }catch(error){

      console.log(error);

    }

  };




  const deletePickup = async(id)=>{


    const confirmDelete = window.confirm(
      "Are you sure you want to delete this pickup request?"
    );


    if(!confirmDelete) return;



    try{


      const token = localStorage.getItem("token");


      await axios.delete(

        `http://localhost:5000/api/pickups/${id}`,

        {

          headers:{
            Authorization:`Bearer ${token}`
          }

        }

      );


      alert("Pickup Request Deleted Successfully");


      fetchPickups();


    }catch(error){

      console.log(error);

    }


  };




  const deleteUser = async(id)=>{


    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user account?"
    );


    if(!confirmDelete) return;



    try{


      const token = localStorage.getItem("token");


      await axios.delete(

        `http://localhost:5000/api/users/${id}`,

        {

          headers:{
            Authorization:`Bearer ${token}`
          }

        }

      );


      fetchUsers();



    }catch(error){

      console.log(error);

    }


  };



  const total = pickups.length;


  const pending = pickups.filter(
    item=>item.status==="Pending"
  ).length;


  const completed = pickups.filter(
    item=>item.status==="Completed"
  ).length;



  return (

    <div className="min-h-screen bg-slate-50 text-slate-900 px-6 py-10 lg:px-12">


      <div className="max-w-6xl mx-auto space-y-8">


        <div className="rounded-[32px] bg-white p-10 shadow-xl">


          <p className="text-sm uppercase tracking-[0.4em] text-emerald-700">
            Admin Panel
          </p>


          <h1 className="mt-4 text-4xl font-bold">
            Waste Management Dashboard
          </h1>


          <button

          onClick={()=>{

            localStorage.clear();

            navigate("/login");

          }}

          className="mt-4 bg-red-500 text-white px-5 py-2 rounded-xl">

            Logout

          </button>


        </div>



        <div className="grid md:grid-cols-3 gap-6">


          <div className="bg-white p-8 rounded-xl shadow">

            <h2 className="text-xl">
              Total
            </h2>

            <p className="text-4xl font-bold">
              {total}
            </p>

          </div>



          <div className="bg-white p-8 rounded-xl shadow">

            <h2 className="text-xl">
              Pending
            </h2>

            <p className="text-4xl font-bold">
              {pending}
            </p>

          </div>




          <div className="bg-white p-8 rounded-xl shadow">

            <h2 className="text-xl">
              Completed
            </h2>

            <p className="text-4xl font-bold">
              {completed}
            </p>

          </div>



        </div>
<div className="bg-red-100 border border-red-400 p-4 rounded-lg mb-6">
  <h2 className="text-xl font-bold text-red-700">
    🚨 Urgent Requests
  </h2>

  {urgentRequests.length === 0 ? (
    <p>No urgent requests.</p>
  ) : (
    urgentRequests.map((item) => (
      <div
        key={item._id}
        className="bg-white p-3 rounded mt-3 shadow"
      >
        <p>{item.name}</p>
        <p>{item.address}</p>
        <p>{getPriority(item.createdAt)}</p>
      </div>
    ))
  )}
</div>




        <div className="bg-white p-8 rounded-xl shadow">


          <h2 className="text-2xl font-bold mb-5">
            Pickup Requests
          </h2>



          <table className="w-full">


          <thead>

          <tr className="bg-emerald-700 text-white">


          <th className="p-3">Name</th>
          <th className="p-3">Email</th>
          <th className="p-3">Waste</th>
          <th className="p-3">Status</th>
          <th className="p-3">Action</th>


          </tr>

          </thead>




          <tbody>


          {
            pickups.map((pickup)=>(


              <tr key={pickup._id} className="border-b">


              <td className="p-3">
                {pickup.name}
              </td>


              <td className="p-3">
                {pickup.email}
              </td>


              <td className="p-3">
                {pickup.wasteType}
              </td>


             <td className="p-3">

  {pickup.status === "Completed" ? (

    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
      Completed
    </span>

  ) : (

    <select
      value={pickup.status}
      onChange={(e) =>
        updateStatus(pickup._id, e.target.value)
      }
      className="border p-2 rounded"
    >
      <option value="Pending">Pending</option>
      <option value="Approved">Approved</option>
      <option value="Assigned">Assigned</option>
      <option value="In Progress">In Progress</option>
      <option value="Completed">Completed</option>
      <option value="Rejected">Rejected</option>
      <option value="Overdue">Overdue</option>
    </select>

  )}

</td>


              <td className="p-3">


              {/* {

              pickup.status==="Pending" &&

              <button

              onClick={()=>updateStatus(pickup._id)}

              className="bg-green-600 text-white px-3 py-2 rounded">

              Complete

              </button>

              } */}



              <button

              onClick={()=>deletePickup(pickup._id)}

              className="bg-red-600 text-white px-3 py-2 rounded ml-2">

              Delete

              </button>


              </td>


              </tr>


            ))
          }


          </tbody>


          </table>


        </div>






        <div className="bg-white p-8 rounded-xl shadow">


        <h2 className="text-2xl font-bold mb-5">
          Registered Users
        </h2>



        <table className="w-full">


        <thead>

        <tr className="bg-emerald-700 text-white">

        <th className="p-3">Name</th>
        <th className="p-3">Email</th>
        <th className="p-3">Phone</th>
        <th className="p-3">Action</th>

        </tr>

        </thead>




        <tbody>


        {

        users.map(user=>(


        <tr key={user._id} className="border-b">


        <td className="p-3">
          {user.name}
        </td>


        <td className="p-3">
          {user.email}
        </td>


        <td className="p-3">
          {user.phone}
        </td>



        <td className="p-3">


        <button

        onClick={()=>deleteUser(user._id)}

        className="bg-red-600 text-white px-3 py-2 rounded">

        Delete

        </button>


        </td>



        </tr>


        ))

        }



        </tbody>


        </table>


        </div>



      </div>


    </div>

  );


};


export default AdminDashboard;