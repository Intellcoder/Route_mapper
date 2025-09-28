import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";


type Props = {};
let current, pickup, dropoff, routeCoords;

const MapView = (props: Props) => {
  console.log("Map");
  const position = [51.505, -0.09];
  return (
    <MapContainer
      center={position}
      zoom={13}
      scrollWheelZoom={false}
      className="w-full h-screen bottom-[-0.5rem] left-0 z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {/* <Marker position={current}>
        <Popup>Current Location</Popup>
      </Marker>
      <Marker position={pickup}>
        <Popup>Pickup</Popup>
      </Marker>
      <Marker position={dropoff}>
        <Popup>Dropoff</Popup>
      </Marker> */}
      {/* 
      <Polyline positions={routeCoords} color="blue" /> */}
    </MapContainer>
  );
};

export default MapView;
