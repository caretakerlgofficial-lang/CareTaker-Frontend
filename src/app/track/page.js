'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Navigation, MapPin, Clock, User, Phone, AlertCircle, Compass, Route } from 'lucide-react';
import dynamic from 'next/dynamic';
import api from '@/lib/api';

// Dynamically load the Leaflet Map component to prevent Server-Side Rendering (SSR) window errors
const LeafletMap = dynamic(() => import('@/components/ui/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[300px] bg-gray-100 rounded-3xl flex flex-col items-center justify-center border border-gray-200">
      <Compass className="w-10 h-10 text-primary-500 animate-pulse mb-2" />
      <p className="text-sm font-semibold text-gray-500">Initializing Live OSM Map...</p>
    </div>
  )
});

export default function TrackPage() {
  const [bookingId, setBookingId] = useState('');
  const [tracking, setTracking] = useState(null);
  const [booking, setBooking] = useState(null);
  const [pickupCoords, setPickupCoords] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (idToSearch = bookingId) => {
    if (!idToSearch.trim()) return;
    setLoading(true);
    setError('');
    
    try {
      const { data } = await api.get(`/tracking/${idToSearch}`);
      setBooking(data.booking);
      setTracking(data.tracking);
      setPickupCoords(data.pickupCoords);
      setDestinationCoords(data.destinationCoords);
      setRouteCoordinates(data.routeCoordinates || []);
      setDistance(data.distance || 0);
      setDuration(data.duration || 0);

      if (!data.booking) {
        setError('No shuttle booking found with that ID.');
        setTracking(null);
      } else if (!data.tracking || (!data.tracking.driver_lat && !data.tracking.lat)) {
        // Driver has not enabled sharing yet, but we will still show the route map
        console.log('Driver has not enabled sharing yet. Route is drawn.');
      }
    } catch (err) {
      setError('Failed to fetch tracking data. Verify your booking ID and network connection.');
      setTracking(null);
    } finally {
      setLoading(false);
    }
  };

  // Poll for live driver coordinate updates every 4 seconds if ride is active
  useEffect(() => {
    let interval = null;
    const isRideActive = tracking && ['accepted', 'picking_up', 'in_transit'].includes(tracking.status);

    if (bookingId && isRideActive) {
      interval = setInterval(async () => {
        try {
          const { data } = await api.get(`/tracking/${bookingId}`);
          if (data.tracking) setTracking(data.tracking);
        } catch (err) {
          console.error('Polling error:', err);
        }
      }, 4000); // Poll every 4 seconds
    }

    return () => { if (interval) clearInterval(interval); };
  }, [bookingId, tracking?.status]);

  // Read URL query parameter for automated tracking upon redirection
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const urlId = searchParams.get('id');
      if (urlId) {
        setBookingId(urlId);
        handleTrack(urlId);
      }
    }
  }, []);

  const formatDistance = (meters) => {
    if (!meters) return 'Calculating...';
    if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
    return `${Math.round(meters)} meters`;
  };

  const formatDuration = (seconds) => {
    if (!seconds) return 'Calculating...';
    const mins = Math.round(seconds / 60);
    if (mins >= 60) {
      const hrs = Math.floor(mins / 60);
      const remainingMins = mins % 60;
      return `${hrs} hr ${remainingMins} mins`;
    }
    return `${mins} mins`;
  };

  // Resolve driver lat/lng correctly depending on key name formats (driver_lat or lat)
  const getDriverCoordinates = () => {
    if (!tracking) return null;
    const lat = tracking.driver_lat || tracking.lat;
    const lng = tracking.driver_lng || tracking.lng;
    if (lat && lng) return { lat: parseFloat(lat), lng: parseFloat(lng) };
    return null;
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl font-bold font-[family-name:var(--font-family-heading)] text-dark-900">Track Your Shuttle</h1>
          <p className="text-dark-500 mt-2">Enter your shuttle booking ID to view driver status & dynamic route calculations</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-primary-100 mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <input value={bookingId} onChange={e => setBookingId(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleTrack()}
                placeholder="Enter Shuttle Booking ID (e.g., SH-XXXXX-XXXX)" 
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-sm font-medium" />
            </div>
            <button onClick={() => handleTrack()} disabled={loading}
              className="px-8 py-4 bg-gradient-to-r from-primary-400 to-primary-500 text-dark-900 rounded-2xl font-bold hover:shadow-lg shadow-primary-400/30 transition-all disabled:opacity-50 text-sm">
              {loading ? 'Searching...' : 'Track Booking'}
            </button>
          </div>
        </motion.div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3 mb-8">
            <AlertCircle size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-700 font-medium">{error}</p>
          </motion.div>
        )}

        {booking && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-5 gap-6">
            {/* Dynamic Leaflet Map Component */}
            <div className="md:col-span-3 bg-white rounded-3xl p-4 shadow-lg border border-gray-100 min-h-[400px] flex flex-col">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-dark-400 flex items-center gap-1.5">
                  <Compass size={14} className="text-primary-500 animate-spin-slow" /> OSM Interactive Navigator
                </span>
                {tracking && tracking.driver_lat && (
                  <span className="text-[10px] bg-green-500/10 text-green-600 px-2 py-0.5 rounded-full font-bold animate-pulse">
                    Live Feed Active
                  </span>
                )}
              </div>
              <div className="flex-1 rounded-2xl overflow-hidden relative min-h-[350px]">
                <LeafletMap 
                  pickupCoords={pickupCoords}
                  destinationCoords={destinationCoords}
                  driverCoords={getDriverCoordinates()}
                  routeCoordinates={routeCoordinates}
                  followDriver={!!getDriverCoordinates()}
                />
              </div>
            </div>

            {/* Info Cards Column */}
            <div className="md:col-span-2 space-y-4">
              {/* Route Summary Stats */}
              <div className="bg-gradient-to-br from-dark-900 to-dark-800 rounded-3xl p-6 text-white shadow-xl">
                <h3 className="font-bold text-base mb-4 flex items-center gap-2 text-primary-400">
                  <Route size={18} /> Route Calculations
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-dark-700/40 p-4 rounded-2xl border border-dark-600/30">
                    <p className="text-xs text-gray-400">Total Distance</p>
                    <p className="text-lg font-bold mt-1 text-white">{formatDistance(distance)}</p>
                  </div>
                  <div className="bg-dark-700/40 p-4 rounded-2xl border border-dark-600/30">
                    <p className="text-xs text-gray-400">Estimated Travel Time</p>
                    <p className="text-lg font-bold mt-1 text-white">{formatDuration(duration)}</p>
                  </div>
                </div>
              </div>

              {/* Ride Status Card */}
              <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                <h3 className="font-bold text-dark-900 text-base mb-4 flex items-center gap-2">
                  <Clock size={18} className="text-primary-500" /> Booking Details
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
                    <span className="text-gray-400">From (Hostel)</span>
                    <span className="font-semibold text-dark-900">{booking.pickup_location}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
                    <span className="text-gray-400">To (Destination)</span>
                    <span className="font-semibold text-dark-900">{booking.destination}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
                    <span className="text-gray-400">Schedule</span>
                    <span className="font-semibold text-dark-900">{booking.travel_date} at {booking.travel_time}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Passengers</span>
                    <span className="font-semibold text-dark-900">{booking.passengers}</span>
                  </div>
                </div>
              </div>

              {/* Driver Details Card */}
              {tracking && (
                <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                  <h3 className="font-bold text-dark-900 text-base mb-4 flex items-center gap-2">
                    <User size={18} className="text-primary-500" /> Driver & Vehicle
                  </h3>
                  {tracking.driver_name ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <User size={20} className="text-primary-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-dark-900">{tracking.driver_name}</p>
                          <p className="text-xs text-gray-400">Assigned Shuttle Captain</p>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <a href={`tel:${tracking.driver_phone || booking.driver?.phone || ''}`} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-dark-700 hover:bg-gray-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors">
                          <Phone size={14} /> Contact
                        </a>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 italic">Assigning driver in progress. Please hold.</p>
                  )}
                </div>
              )}

              {/* Timeline Status */}
              {tracking && (
                <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                  <h3 className="font-bold text-dark-900 text-base mb-4">Shuttle Captain Timeline</h3>
                  <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-100">
                    {['accepted', 'picking_up', 'in_transit', 'completed'].map((statusOption, idx) => {
                      const timelineIndex = ['accepted', 'picking_up', 'in_transit', 'completed'].indexOf(tracking.status);
                      const isCompleted = timelineIndex >= idx;
                      const isActive = timelineIndex === idx;

                      return (
                        <div key={statusOption} className="flex items-center gap-4 relative">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border z-10 transition-all ${
                            isActive ? 'bg-primary-500 border-primary-500 shadow-md shadow-primary-200' :
                            isCompleted ? 'bg-green-500 border-green-500' : 'bg-white border-gray-200'
                          }`}>
                            {isCompleted && !isActive ? (
                              <span className="text-[10px] text-white font-bold">✓</span>
                            ) : (
                              <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-white' : 'bg-gray-300'}`} />
                            )}
                          </div>
                          <div>
                            <span className={`text-sm capitalize font-semibold block transition-colors ${
                              isActive ? 'text-primary-600' : isCompleted ? 'text-dark-900' : 'text-gray-400'
                            }`}>
                              {statusOption.replace('_', ' ')}
                            </span>
                            {isActive && (
                              <span className="text-[10px] text-gray-400 font-medium">Active Stage</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
