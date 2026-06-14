import dynamic from "next/dynamic";

const DynamicFlightMap = dynamic(() => import("./FlightMap"), { ssr: false });

export default DynamicFlightMap;
