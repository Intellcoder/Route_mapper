const TripForm = () => {
  return (
    <div className="bg-white mx-3 py-4 px-4 rounded-lg shadow-xl mt-[10%] self-center">
      <form action="">
        <div className="pb-2 pt-3">
          <h1 className="text-3xl font-medium text-gray-600">Trip Planner</h1>
        </div>
        <div className="flex flex-col p-2">
          <label htmlFor="location" className="text-xl">
            Current Location
          </label>
          <input
            type="text"
            className="border-2 outline-none mt-2 border-gray-400 px-2 py-2 shadow-xl rounded-lg"
          />
        </div>
        <div className="flex flex-col p-2">
          <label htmlFor="location" className="text-xl">
            Pickup Location
          </label>
          <input
            type="text"
            className="border-2 outline-none mt-2 border-gray-400 px-2 py-2 rounded-lg shadow-xl"
          />
        </div>
        <div className="flex flex-col p-2">
          <label htmlFor="location" className="text-xl">
            Dropoff Location
          </label>
          <input
            type="text"
            className="border-2 border-gray-400 outline-none px-2 py-2 mt-2 rounded-lg shadow-xl"
          />
        </div>
        <div className="flex flex-col p-2">
          <label htmlFor="location" className="text-xl">
            Current Cycle Hours Used
          </label>
          <input
            type="text"
            className="border-2 border-gray-400 outline-none px-2 py-2 mt-2 rounded-lg shadow-xl"
          />
        </div>
        <div className="mt-5 mb-2 flex justify-evenly">
          <button className="bg-primary rounded-xl px-2 py-2 text-white text-xl">
            Calculate Route
          </button>
          <button className="rounded-xl px-2 py-2 border border-gray-500 text-xl ">
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default TripForm;
