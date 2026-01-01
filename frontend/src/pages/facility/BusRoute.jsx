import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBuses } from "../../slice/busSlice";
import Reveal from "../../components/Reveal";

const BusRoute = () => {
  const dispatch = useDispatch();

  const {
    buses = [],
    loading,
    error,
  } = useSelector((state) => state.bus || {});

  useEffect(() => {
    dispatch(fetchBuses());
  }, [dispatch]);

  if (loading)
    return <p className="text-center text-gray-400 mt-10">Loading…</p>;
  if (error)
    return <p className="text-center text-red-500 mt-10">Error: {error}</p>;

  return (
    <>
      <section className="bg-white py-16 px-6 md:px-20">
        <div></div>
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
mb-10 tracking-wide"
          >
            Our Bus Routes
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {buses.map((bus) => (
            <Reveal key={bus.id}>
              <div className="group bg-white border-l-4 border-[#EF4444] rounded-xl shadow-md hover:shadow-xl transition transform hover:scale-105 p-6 flex flex-col justify-between">
                <h3 className="text-lg font-bold text-[#1a237e] mb-3 group-hover:text-[#EF4444] transition">
                  Bus Number -  {bus.bus_number}
                </h3>
                <p className="text-gray-700">
                  <span className="font-semibold text-[#EF4444] group-hover:text-[#1a237e]">
                    Driver Name:
                  </span>{" "}
                  {bus.driver_name}
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold text-[#EF4444] group-hover:text-[#1a237e]">
                    Mobile Number:
                  </span>{" "}
                  {bus.driver_mobile}
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold text-[#EF4444] group-hover:text-[#1a237e]">
                    Bus Route:
                  </span>{" "}
                  {bus.route}
                </p>
                {bus.emergency_number && (
                  <p className="text-gray-700">
                    <span className="font-semibold text-[#EF4444] group-hover:text-[#1a237e]">
                      Emergency Number:
                    </span>{" "}
                    {bus.emergency_number}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
};

export default BusRoute;
