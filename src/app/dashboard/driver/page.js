'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import api from '@/lib/api';
import { Navigation, MapPin, Clock, User, Phone, Play, LogOut, Wifi, WifiOff, ChevronDown, ChevronUp, Compass, Car } from 'lucide-react';

const LeafletMap = dynamic(() => import('@/components/ui/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[280px] bg-dark-900 rounded-2xl flex items-center justify-center">
      <Compass className="w-8 h-8 text-primary-500 animate-pulse" />
    </div>
  )
});

export default function DriverDashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const router = useRouter();
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [online, setOnline] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [expandedRide, setExpandedRide] = useState(null);
  const [driverPos, setDriverPos] = useState(null);
  const [rideRoutes, setRideRoutes] = useState({}); // { [rideId]: { pickupCoords, destCoords, routeCoords } }
  const watchIdRef = useRef(null);
  const activeBookingIdRef = useRef(null);

  const activeRide = rides.find(r => ['picking_up', 'in_transit'].includes(r.ride_status));

  useEffect(() => {
    activeBookingIdRef.current = activeRide?.booking_id || null;
  }, [activeRide]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { router.push('/auth/login'); return; }
    if (user.role === 'student') { router.push('/dashboard/student'); return; }
    if (user.role === 'admin') { router.push('/dashboard/admin'); return; }
    if (user.role === 'driver') fetchRides();
  }, [user, authLoading]);

  // Auto-expand active ride and fetch its route
  useEffect(() => {
    if (activeRide && expandedRide !== activeRide.id) {
      setExpandedRide(activeRide.id);
      fetchRideRoute(activeRide);
    }
  }, [activeRide?.id]);

  const fetchRides = async () => {
    try {
      const { data } = await api.get('/driver/rides');
      setRides(data.rides || []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const fetchRideRoute = async (ride) => {
    if (rideRoutes[ride.id]) return; // already fetched
    try {
      const { data } = await api.get(`/tracking/${ride.booking_id}`);
      setRideRoutes(prev => ({
        ...prev,
        [ride.id]: {
          pickupCoords: data.pickupCoords,
          destCoords: data.destinationCoords,
          routeCoords: data.routeCoordinates || []
        }
      }));
    } catch (err) { console.error('Route fetch failed:', err); }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/driver/ride/${id}`, { ride_status: status });
      fetchRides();
    } catch (err) { alert('Failed to update'); }
  };

  const toggleOnline = async () => {
    try {
      await api.put('/driver/availability', { available: !online });
      setOnline(!online);
    } catch (err) { alert('Failed'); }
  };

  const startLocationSharing = () => {
    if (!navigator.geolocation) return alert('Geolocation not supported');
    setSharing(true);
    watchIdRef.current = navigator.geolocation.watchPosition(
      async (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setDriverPos(coords);
        try {
          await api.post('/driver/location', {
            lat: coords.lat,
            lng: coords.lng,
            bookingId: activeBookingIdRef.current
          });
        } catch (err) { console.error(err); }
      },
      (err) => console.error(err),
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 }
    );
  };

  const stopLocationSharing = () => {
    if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
    setSharing(false);
    setDriverPos(null);
  };

  useEffect(() => () => {
    if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
  }, []);

  if (authLoading || !user || user.role !== 'driver') return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900">
      <div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" />
    </div>
  );

  const statusActions = {
    pending:    { next: 'accepted',   label: 'Accept Ride',   color: 'bg-green-500 hover:bg-green-600' },
    accepted:   { next: 'picking_up', label: 'Start Pickup',  color: 'bg-blue-500 hover:bg-blue-600' },
    picking_up: { next: 'in_transit', label: 'Passenger Onboard — Start Ride', color: 'bg-indigo-500 hover:bg-indigo-600' },
    in_transit: { next: 'completed',  label: 'Complete Ride', color: 'bg-green-500 hover:bg-green-600' },
  };

  const statusColor = (s) =>
    s === 'completed' ? 'bg-green-500/20 text-green-400' :
    s === 'in_transit' ? 'bg-blue-500/20 text-blue-400' :
    s === 'picking_up' ? 'bg-indigo-500/20 text-indigo-400' :
    s === 'accepted' ? 'bg-purple-500/20 text-purple-400' :
    s === 'cancelled' ? 'bg-red-500/20 text-red-400' :
    'bg-amber-500/20 text-amber-400';

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      {/* Header */}
      <div className="border-b border-dark-700 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
            <Navigation size={18} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold">Driver Dashboard</h1>
            <p className="text-xs text-dark-500">{user.full_name}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggleOnline}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${online ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-dark-700 text-dark-500 border border-dark-600'}`}>
            {online ? <Wifi size={14} /> : <WifiOff size={14} />}
            {online ? 'Online' : 'Offline'}
          </button>
          <button onClick={logout} className="p-2 rounded-lg hover:bg-dark-700">
            <LogOut size={18} className="text-dark-500" />
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Location Sharing Banner */}
        <AnimatePresence mode="wait">
          {!sharing ? (
            <motion.div key="off" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4 mb-6 flex items-center justify-between">
              <div>
                <p className="font-medium text-blue-400 text-sm">Enable Location Sharing</p>
                <p className="text-xs text-dark-500 mt-0.5">Students see your live position on the map</p>
              </div>
              <button onClick={startLocationSharing}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold transition-colors">
                Enable
              </button>
            </motion.div>
          ) : (
            <motion.div key="on" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <div>
                  <p className="text-sm font-medium text-green-400">Location sharing active</p>
                  {driverPos && (
                    <p className="text-[10px] text-dark-500 mt-0.5 font-mono">
                      {driverPos.lat.toFixed(5)}, {driverPos.lng.toFixed(5)}
                    </p>
                  )}
                </div>
              </div>
              <button onClick={stopLocationSharing}
                className="px-3 py-1.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-xs font-medium hover:bg-red-500/20 transition-colors">
                Stop
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <h2 className="text-lg font-bold mb-4">Assigned Rides</h2>

        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-32 skeleton-loader rounded-2xl !bg-dark-800 mb-4" />
          ))
        ) : rides.length === 0 ? (
          <div className="bg-dark-800 rounded-2xl p-12 text-center border border-dark-700">
            <Car size={40} className="text-dark-600 mx-auto mb-3" />
            <p className="text-dark-500">No rides assigned yet</p>
            <p className="text-xs text-dark-600 mt-1">Go online and wait for the admin to assign rides</p>
          </div>
        ) : (
          <div className="space-y-4">
            {rides.map((ride, i) => {
              const routeData = rideRoutes[ride.id];
              const isExpanded = expandedRide === ride.id;
              const isActive = ['picking_up', 'in_transit', 'accepted'].includes(ride.ride_status);

              return (
                <motion.div key={ride.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`bg-dark-800 rounded-2xl border overflow-hidden transition-all ${isActive ? 'border-primary-500/30' : 'border-dark-700'}`}>

                  {/* Ride Header — always visible */}
                  <button
                    className="w-full p-5 text-left"
                    onClick={() => {
                      const next = isExpanded ? null : ride.id;
                      setExpandedRide(next);
                      if (next) fetchRideRoute(ride);
                    }}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-mono text-xs text-blue-400">{ride.booking_id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusColor(ride.ride_status)}`}>
                            {ride.ride_status.replace('_', ' ')}
                          </span>
                          {isActive && <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />}
                        </div>
                        <div className="space-y-1 text-sm">
                          <p className="flex items-center gap-2 text-dark-300"><User size={13} /> {ride['users!shuttle_bookings_user_id_fkey']?.full_name || ride.users?.full_name}</p>
                          <p className="flex items-center gap-2 text-dark-400"><Phone size={13} /> {ride['users!shuttle_bookings_user_id_fkey']?.phone || ride.users?.phone}</p>
                          <p className="flex items-center gap-2 text-dark-400">
                            <MapPin size={13} />
                            <span className="text-amber-400">{ride.pickup_location}</span>
                            <span className="text-dark-600">→</span>
                            <span className="text-blue-400">{ride.destination}</span>
                          </p>
                          <p className="flex items-center gap-2 text-dark-500"><Clock size={13} /> {ride.travel_date} at {ride.travel_time}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <p className="text-lg font-bold text-primary-400">₹{ride.price}</p>
                        {isExpanded ? <ChevronUp size={16} className="text-dark-500" /> : <ChevronDown size={16} className="text-dark-500" />}
                      </div>
                    </div>
                  </button>

                  {/* Expanded: Navigation Map + Actions */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t border-dark-700">

                        {/* Navigation Map */}
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-semibold text-dark-400 flex items-center gap-1.5">
                              <Compass size={12} className="text-primary-500" /> Navigation Map
                            </p>
                            {sharing && driverPos && (
                              <span className="text-[10px] bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full font-semibold animate-pulse">
                                📍 Live
                              </span>
                            )}
                          </div>
                          <div className="rounded-2xl overflow-hidden" style={{ height: '300px' }}>
                            <LeafletMap
                              pickupCoords={routeData?.pickupCoords}
                              destinationCoords={routeData?.destCoords}
                              driverCoords={sharing ? driverPos : null}
                              routeCoordinates={routeData?.routeCoords}
                            />
                          </div>
                          {/* Map Legend */}
                          <div className="flex items-center gap-4 mt-2 text-[10px] text-dark-500 px-1">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> Pickup</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400 inline-block" /> Drop-off</span>
                            {sharing && driverPos && <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 inline-block" /> You</span>}
                          </div>

                          {/* Quick Navigation Links */}
                          {routeData?.pickupCoords && (
                            <div className="grid grid-cols-2 gap-2 mt-3">
                              <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${routeData.pickupCoords.lat},${routeData.pickupCoords.lng}&travelmode=driving`}
                                target="_blank" rel="noopener noreferrer"
                                className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold hover:bg-amber-500/20 transition-colors">
                                <Navigation size={12} /> Navigate to Pickup
                              </a>
                              {routeData?.destCoords && (
                                <a
                                  href={`https://www.google.com/maps/dir/?api=1&destination=${routeData.destCoords.lat},${routeData.destCoords.lng}&travelmode=driving`}
                                  target="_blank" rel="noopener noreferrer"
                                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold hover:bg-blue-500/20 transition-colors">
                                  <MapPin size={12} /> Navigate to Dropoff
                                </a>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Status Action Buttons */}
                        {statusActions[ride.ride_status] && (
                          <div className="px-4 pb-4 flex gap-2">
                            <button onClick={() => updateStatus(ride.id, statusActions[ride.ride_status].next)}
                              className={`flex-1 py-3 ${statusActions[ride.ride_status].color} text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors`}>
                              <Play size={14} fill="white" /> {statusActions[ride.ride_status].label}
                            </button>
                            {ride.ride_status === 'pending' && (
                              <button onClick={() => updateStatus(ride.id, 'cancelled')}
                                className="px-4 py-3 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl text-sm font-semibold hover:bg-red-500/20 transition-colors">
                                Decline
                              </button>
                            )}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
