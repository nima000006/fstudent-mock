"use client";
// import Globe, { GlobeMethods } from "react-globe.gl";
// import { PointsDataType } from "./world-globe-types";

// const markers: PointsDataType[] = [
//   {
//     lat: 1.3521,
//     lng: 103.8198,
//     size: 1,
//     color: "red",
//   },
//   {
//     color: "blue",
//     lat: 40.73061,
//     lng: -73.935242,
//     size: 1,
//   },
//   {
//     color: "orange",
//     lat: 37.773972,
//     lng: -122.431297,
//     size: 1,
//   },
//   {
//     color: "gold",
//     lat: 39.9042,
//     lng: 116.4074,
//     size: 1,
//   },
//   {
//     color: "green",
//     lat: 51.5074,
//     lng: 0.1278,
//     size: 1,
//   },
//   {
//     color: "gold",
//     lat: 29.76,
//     lng: -95.3698,
//     size: 1,
//   },
//   {
//     color: "red",
//     lat: 35.69,
//     lng: 51.33,
//     size: 1,
//   },
// ];

const WorldGlobe = () => {
  // const globeRef = useRef<GlobeMethods | undefined>();

  // useEffect(() => {
  //   const globe = globeRef.current;
  //   if (globe) {
  //     globe.controls().autoRotate = true;
  //     globe.controls().autoRotateSpeed = 0.0;
  //     //   globe.pointOfView({ lat: 35.6892, lng: 51.389, altitude: 2 }, 1000);
  //   }
  // }, []);

  return (
    <div className="flex justify-center items-center min-h-screen overflow-hidden">
      {/* <Globe
        ref={globeRef}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundColor="rgba(0,0,0,0)"
        pointsData={markers}
        // width={800}
      /> */}
    </div>
  );
};

export default WorldGlobe;
