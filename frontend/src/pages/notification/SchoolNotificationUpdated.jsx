import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSchoolNotifications } from "../../slice/schoolNotificationSlice";



const SchoolNotification = () => {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector(state => state.schoolNotifications);

  useEffect(() => {
    dispatch(fetchSchoolNotifications());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
   
   <div className="container mx-auto px-6 py-12">
 

  {loading && <p className="text-center text-gray-500">Loading notifications...</p>}
  {error && <p className="text-center text-red-600">{error}</p>}

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {list.length > 0 ? (
      list.map((notif) => (
        <div
          key={notif.id}
          className="bg-white rounded-xl shadow-md border-l-4 border-[#EF4444] p-5 transform transition duration-300 hover:scale-105 hover:shadow-xl"
        >
          <h3 className="text-xl font-semibold text-[#008300] mb-2">{notif.heading}</h3>
          <p className="text-gray-700 mb-3">{notif.title}</p>
          <p className="text-sm text-[#EF4444] font-bold">{new Date(notif.date).toLocaleDateString()}</p>
        </div>
      ))
    ) : (
      !loading && <p className="text-center text-gray-500 col-span-full">No notifications available.</p>
    )}
  </div>
</div>

    </>
  );
};

export default SchoolNotification;
