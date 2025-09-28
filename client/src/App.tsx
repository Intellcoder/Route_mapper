import "./App.css";
import TripForm from "./components/TripForm";
import Header from "./components/Header";
import "leaflet/dist/leaflet.css";
import MapView from "./components/MapView";

function App() {
  return (
    <>
      <Header />
      <div className="grid md:grid-cols-[40%_60%]  bg-gray-100 h-screen">
        {/*FORM AREA*/}
        <TripForm />
        <div className="pl-6">
          <div className="">
            {/*map area*/}
            <MapView />
          </div>
          <div>{/*ELD LOG*/}</div>
        </div>
      </div>
    </>
  );
}

export default App;
