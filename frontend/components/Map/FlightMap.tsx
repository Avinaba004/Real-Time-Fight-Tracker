"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import type { Map as LeafletMap } from "leaflet";

export default function FlightMap() {
	const center: [number, number] = [22.5726, 88.3639];
	const [map, setMap] = useState<LeafletMap | null>(null);

	useEffect(() => {
		if (!map) return;

		// Invalidate size after mount so Leaflet recalculates when container height settles.
		const invalidate = () => map.invalidateSize();

		// Call once on mount (next frame) and attach observers for future resizes.
		requestAnimationFrame(() => invalidate());

		const ro = new ResizeObserver(() => invalidate());
		ro.observe(map.getContainer());
		window.addEventListener("resize", invalidate);

		return () => {
			ro.disconnect();
			window.removeEventListener("resize", invalidate);
		};
	}, [map]);

	return (
		<div className="w-full h-full min-h-[400px]">
			<MapContainer
				center={center}
				zoom={10}
				scrollWheelZoom={true}
				whenCreated={(m) => setMap(m)}
				style={{ height: "100%", width: "100%" }}
			>
				<TileLayer
					attribution="© OpenStreetMap contributors © CARTO"
					url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
				/>
			</MapContainer>
		</div>
	);
}
