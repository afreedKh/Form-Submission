const UserTable = ({ userData, setUserData }) => {
  const handleDelete = (index)=>{
    const filteredData = userData.filter((_,ind)=>ind !==index)
    setUserData(filteredData)
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 shadow-sm mt-8 mx-14">
      <table className="w-full text-sm text-left">
        <thead className="bg-zinc-100 text-zinc-700">
          <tr>
            <th className="px-6 py-4 font-semibold">SL No</th>
            <th className="px-6 py-4 font-semibold">Name</th>
            <th className="px-6 py-4 font-semibold">Email</th>
            <th className="px-6 py-4 font-semibold">Age</th>
            <th className="px-6 py-4 font-semibold">Action</th>
          </tr>
        </thead>

        <tbody>
          {userData.map((data, index) => (
            <tr
              key={index}
              className="border-t border-zinc-200 hover:bg-zinc-50 transition-colors"
            >
              <td className="px-6 py-4">{index + 1}</td>
              <td className="px-6 py-4 font-medium text-zinc-800">
                {data.name}
              </td>
              <td className="px-6 py-4 text-zinc-600">{data.email}</td>
              <td className="px-6 py-4">{data.age}</td>
              <td className="px-6 py-4">
                <button onClick={()=>handleDelete(index)} className="bg-amber-800 rounded-2xl px-3 py-1 text-amber-50">delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
