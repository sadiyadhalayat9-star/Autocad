import React, { useEffect, useRef } from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  MapPin,
  WifiOff,
  Navigation,
  Compass,
  AlertTriangle,
  RefreshCw,
  Radio,
  Clock,
  Car
} from 'lucide-react';
import L from 'leaflet';

export const LocationScreen = () => {
  const { location, toggleGpsStatus, vehicle } = useAutoGuard();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  const isGpsAvailable = location.gpsStatus === 'AVAILABLE';

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Destroy previous map instance if re-rendering
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Initialize Leaflet Map centered at vehicle coordinates
    const map = L.map(mapContainerRef.current, {
      center: [location.lat, location.lng],
      zoom: 15,
      zoomControl: false
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    // OpenStreetMap dark styled tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    // Custom Glowing Vehicle Marker Icon
    const customIcon = L.divIcon({
      className: 'custom-vehicle-marker',
      html: `
        <div style="
          position: relative;
          width: 42px;
          height: 42px;
          background: radial-gradient(circle, rgba(0,240,255,1) 0%, rgba(37,99,235,1) 100%);
          border-radius: 50%;
          border: 3px solid #ffffff;
          box-shadow: 0 0 20px rgba(0,240,255,0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #000000;
        ">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
            <circle cx="7" cy="17" r="2"/>
            <circle cx="17" cy="17" r="2"/>
          </svg>
        </div>
      `,
      iconSize: [42, 42],
      iconAnchor: [21, 21]
    });

    const marker = L.marker([location.lat, location.lng], { icon: customIcon }).addTo(map);
    marker.bindPopup(`<b>${vehicle.make} ${vehicle.model}</b><br/>${location.address}`).openPopup();

    mapInstanceRef.current = map;
    markerRef.current = marker;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [location.lat, location.lng, isGpsAvailable]);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 space-y-6 pb-24 md:pb-12">
      
      {/* Top Header & Status Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-3xl p-5 border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              Vehicle Location Telemetry
            </h1>
            <span className={`px-2.5 py-0.5 text-xs font-mono font-bold rounded-full ${
              isGpsAvailable
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
            }`}>
              {isGpsAvailable ? 'LIVE GPS AVAILABLE' : 'OFFLINE / CACHED FALLBACK'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">{location.address}</p>
        </div>

        <button
          onClick={() => toggleGpsStatus(isGpsAvailable ? 'OFFLINE' : 'AVAILABLE')}
          className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold border transition-all flex items-center space-x-2 ${
            isGpsAvailable
              ? 'bg-slate-900 hover:bg-amber-950/40 text-amber-300 border-slate-800 hover:border-amber-500/40'
              : 'bg-slate-900 hover:bg-emerald-950/40 text-emerald-300 border-slate-800 hover:border-emerald-500/40'
          }`}
        >
          <Radio className="w-4 h-4" />
          <span>{isGpsAvailable ? 'Simulate Signal Loss (Offline Mode)' : 'Restore Live GPS Signal'}</span>
        </button>
      </div>

      {/* OFFLINE FALLBACK BANNER REQUIRED BY PROMPT */}
      {!isGpsAvailable && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 flex items-center space-x-3 text-amber-300 text-xs animate-fadeIn">
          <AlertTriangle className="w-6 h-6 shrink-0 text-amber-400" />
          <div>
            <p className="font-bold text-sm">GPS Connection Unavailable — Displaying Last Known Cached Location</p>
            <p className="text-slate-300 text-[11px] mt-0.5">
              Internet or satellite lock lost. Displaying last stored position logged at {new Date(location.lastUpdated).toLocaleTimeString()}. Commands will be queued.
            </p>
          </div>
        </div>
      )}

      {/* Map View Container */}
      <div className="relative w-full h-[500px] rounded-3xl overflow-hidden glass-panel border border-slate-800 shadow-2xl">
        <div ref={mapContainerRef} className="w-full h-full z-10" />

        {/* Floating Telemetry Box over Map */}
        <div className="absolute top-4 left-4 z-20 glass-panel-glow p-4 rounded-2xl border border-slate-800 max-w-xs space-y-2 text-xs">
          <div className="flex items-center space-x-2 text-cyan-400 font-bold">
            <Compass className="w-4 h-4 animate-spin-slow" />
            <span>GPS Satellite Lock</span>
          </div>
          <div className="space-y-1 font-mono text-[11px] text-slate-300">
            <p>Lat: <span className="text-white font-bold">{location.lat}</span></p>
            <p>Lng: <span className="text-white font-bold">{location.lng}</span></p>
            <p>Satellites: <span className="text-emerald-400 font-bold">{isGpsAvailable ? location.satellites : 0}</span></p>
            <p>Altitude: <span className="text-slate-200">{location.altitude} m</span></p>
          </div>
        </div>
      </div>

    </div>
  );
};
