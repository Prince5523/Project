// Nairobi Transit Desktop Application
class NairobiTransitDesktop {
    constructor() {
        this.map = null;
        this.liveMap = null;
        this.vehicles = [];
        this.vehicleMarkers = [];
        this.trackingCircle = null;
        this.currentSection = 'dashboard';
        this.init();
    }

    init() {
        console.log('🚀 Nairobi Transit Desktop App Starting...');
        
        // Initialize navigation
        this.initNavigation();
        
        // Initialize dashboard
        this.initDashboard();
        
        // Initialize other sections
        this.initLiveMap();
        this.initRoutePlanner();
        this.initAnalytics();
        this.initSettings();
        this.initHelp();
        
        // Show dashboard by default
        this.showSection('dashboard');
        
        console.log('✅ App initialized successfully');
    }

    // ============ NAVIGATION ============
    initNavigation() {
        // Sidebar navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                this.showSection(section);
            });
        });

        // Window controls (simulated)
        document.querySelectorAll('.window-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (btn.classList.contains('close-btn')) {
                    this.showNotification('App would close here', 'warning');
                } else if (btn.classList.contains('min-btn')) {
                    this.showNotification('App would minimize here', 'info');
                } else if (btn.classList.contains('max-btn')) {
                    this.showNotification('App would maximize here', 'info');
                }
            });
        });
    }

    showSection(sectionId) {
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.section === sectionId) {
                item.classList.add('active');
            }
        });

        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        const section = document.getElementById(`${sectionId}-section`);
        if (section) {
            section.classList.add('active');
            this.currentSection = sectionId;
            
            // Initialize section if needed
            switch(sectionId) {
                case 'dashboard':
                    if (!this.map) this.initDashboardMap();
                    break;
                case 'live-map':
                    if (!this.liveMap) this.initLiveMapMap();
                    break;
            }
            
            this.showNotification(`Switched to ${sectionId.replace('-', ' ')}`, 'info');
        }
    }

    // ============ DASHBOARD ============
    initDashboard() {
        // Dashboard map
        this.initDashboardMap();
        
        // Dashboard vehicles data
        this.initVehicles();
        
        // Dashboard buttons
        document.getElementById('refresh-data')?.addEventListener('click', () => {
            this.refreshDashboardData();
        });
        
        document.getElementById('add-vehicle')?.addEventListener('click', () => {
            this.addNewVehicle();
        });
        
        document.getElementById('locate-me')?.addEventListener('click', () => {
            this.centerMapOnNairobi();
        });
        
        document.getElementById('zoom-in')?.addEventListener('click', () => {
            if (this.map) this.map.zoomIn();
        });
        
        document.getElementById('zoom-out')?.addEventListener('click', () => {
            if (this.map) this.map.zoomOut();
        });
        
        // Start live updates
        this.startLiveUpdates();
    }

    initDashboardMap() {
        const nairobiCenter = [-1.286389, 36.817223];
        
        // Create map
        this.map = L.map('map').setView(nairobiCenter, 12);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);
        
        // Add Nairobi boundary
        L.rectangle([
            [-1.35, 36.70],
            [-1.15, 36.95]
        ], {
            color: "#3b82f6",
            weight: 2,
            fillOpacity: 0.05
        }).addTo(this.map);
        
        // Add landmarks
        this.addLandmarks(this.map);
        
        // Add major routes
        this.addMajorRoutes(this.map);
    }

    initVehicles() {
        // Initial vehicles data
        this.vehicles = [
            {
                id: 1,
                name: "Bus 100",
                type: "bus",
                route: "CBD → Karen",
                capacity: 32,
                passengers: 28,
                lat: -1.300,
                lng: 36.800,
                speed: 42,
                eta: "12 min",
                status: "available",
                driver: "John Mwangi",
                lastUpdate: new Date()
            },
            {
                id: 2,
                name: "Matatu 33W",
                type: "matatu",
                route: "CBD → Westlands",
                capacity: 14,
                passengers: 10,
                lat: -1.280,
                lng: 36.810,
                speed: 48,
                eta: "8 min",
                status: "available",
                driver: "Peter Ochieng",
                lastUpdate: new Date()
            },
            {
                id: 3,
                name: "Bus 125",
                type: "bus",
                route: "Westlands → Kasarani",
                capacity: 32,
                passengers: 22,
                lat: -1.250,
                lng: 36.850,
                speed: 38,
                eta: "18 min",
                status: "busy",
                driver: "Sarah Kamau",
                lastUpdate: new Date()
            },
            {
                id: 4,
                name: "Matatu 46R",
                type: "matatu",
                route: "CBD → Embakasi",
                capacity: 14,
                passengers: 12,
                lat: -1.310,
                lng: 36.820,
                speed: 52,
                eta: "15 min",
                status: "available",
                driver: "David Omondi",
                lastUpdate: new Date()
            },
            {
                id: 5,
                name: "Bus 111",
                type: "bus",
                route: "Kasarani → CBD",
                capacity: 32,
                passengers: 18,
                lat: -1.230,
                lng: 36.870,
                speed: 45,
                eta: "20 min",
                status: "busy",
                driver: "Grace Wanjiru",
                lastUpdate: new Date()
            },
            {
                id: 6,
                name: "Matatu 58K",
                type: "matatu",
                route: "Karen → CBD",
                capacity: 14,
                passengers: 8,
                lat: -1.320,
                lng: 36.730,
                speed: 50,
                eta: "25 min",
                status: "available",
                driver: "James Kariuki",
                lastUpdate: new Date()
            }
        ];
        
        // Add vehicle markers to dashboard map
        this.addVehicleMarkers(this.map);
        
        // Populate vehicles table
        this.updateVehiclesTable();
        
        // Update stats
        this.updateStats();
    }

    addVehicleMarkers(mapInstance) {
        // Clear existing markers
        if (this.vehicleMarkers && this.vehicleMarkers.length > 0) {
            this.vehicleMarkers.forEach(marker => {
                if (marker && mapInstance.hasLayer(marker)) {
                    mapInstance.removeLayer(marker);
                }
            });
        }
        
        this.vehicleMarkers = [];
        
        this.vehicles.forEach(vehicle => {
            let color = '#10b981'; // Green for available
            if (vehicle.status === 'busy') color = '#f59e0b'; // Orange for busy
            
            const icon = L.divIcon({
                html: `
                    <div style="
                        background: ${color};
                        width: 24px;
                        height: 24px;
                        border-radius: 50%;
                        border: 3px solid white;
                        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-weight: bold;
                        font-size: 11px;
                        cursor: pointer;
                    ">${vehicle.type === 'bus' ? 'B' : 'M'}</div>
                `,
                className: 'vehicle-marker',
                iconSize: [30, 30],
                iconAnchor: [15, 15]
            });
            
            const marker = L.marker([vehicle.lat, vehicle.lng], { icon })
                .addTo(mapInstance)
                .bindPopup(`
                    <div style="padding: 15px; min-width: 250px;">
                        <h4 style="margin: 0 0 10px 0; color: #1e40af;">${vehicle.name}</h4>
                        <div style="color: #64748b; margin-bottom: 10px;">
                            <i class="fas fa-route" style="margin-right: 8px;"></i>${vehicle.route}
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 14px;">
                            <div>
                                <i class="fas fa-user" style="margin-right: 6px;"></i>
                                Driver: ${vehicle.driver}
                            </div>
                            <div>
                                <i class="fas fa-users" style="margin-right: 6px;"></i>
                                ${vehicle.passengers}/${vehicle.capacity}
                            </div>
                            <div>
                                <i class="fas fa-tachometer-alt" style="margin-right: 6px;"></i>
                                ${vehicle.speed} km/h
                            </div>
                            <div>
                                <i class="fas fa-clock" style="margin-right: 6px;"></i>
                                ETA: ${vehicle.eta}
                            </div>
                        </div>
                        <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #e2e8f0;">
                            <span style="padding: 4px 12px; border-radius: 20px; background: ${vehicle.status === 'available' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)'}; color: ${vehicle.status === 'available' ? '#10b981' : '#f59e0b'}; font-size: 12px;">
                                ${vehicle.status === 'available' ? 'Available' : 'Busy'}
                            </span>
                        </div>
                    </div>
                `);
            
            this.vehicleMarkers.push(marker);
            
            // Add click event
            marker.on('click', () => {
                this.selectVehicle(vehicle.id);
            });
        });
    }

    updateVehiclesTable() {
        const tbody = document.getElementById('vehicles-tbody');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        this.vehicles.forEach(vehicle => {
            const row = document.createElement('tr');
            row.dataset.id = vehicle.id;
            row.style.cursor = 'pointer';
            row.addEventListener('click', () => this.selectVehicle(vehicle.id));
            
            row.innerHTML = `
                <td>
                    <strong>${vehicle.name}</strong><br>
                    <small style="color: #64748b;">${vehicle.type.toUpperCase()}</small>
                </td>
                <td>${vehicle.route}</td>
                <td>
                    <span class="status-badge ${vehicle.status === 'available' ? 'status-available' : 'status-busy'}">
                        ${vehicle.status === 'available' ? 'Available' : 'Busy'}
                    </span>
                </td>
                <td>${vehicle.passengers}/${vehicle.capacity}</td>
                <td>${vehicle.speed} km/h</td>
                <td>${vehicle.eta}</td>
                <td>
                    <button class="action-btn" onclick="app.trackVehicle(${vehicle.id}); event.stopPropagation();">
                        <i class="fas fa-map-marker-alt"></i>
                    </button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }

    selectVehicle(vehicleId) {
        const vehicle = this.vehicles.find(v => v.id === vehicleId);
        if (!vehicle) return;
        
        // Center map on vehicle
        if (this.map) {
            this.map.setView([vehicle.lat, vehicle.lng], 14);
        }
        
        // Open popup
        const marker = this.vehicleMarkers[vehicleId - 1];
        if (marker) {
            marker.openPopup();
        }
        
        // Highlight row in table
        document.querySelectorAll('#vehicles-tbody tr').forEach(row => {
            row.style.background = row.dataset.id == vehicleId ? 'rgba(59, 130, 246, 0.05)' : '';
        });
        
        this.showNotification(`Selected ${vehicle.name}`, 'info');
    }

    trackVehicle(vehicleId) {
        const vehicle = this.vehicles.find(v => v.id === vehicleId);
        if (!vehicle) return;
        
        if (this.map) {
            this.map.setView([vehicle.lat, vehicle.lng], 16);
        }
        
        // Create a circle around the vehicle
        if (this.trackingCircle && this.map) {
            this.map.removeLayer(this.trackingCircle);
        }
        
        if (this.map) {
            this.trackingCircle = L.circle([vehicle.lat, vehicle.lng], {
                color: '#3b82f6',
                fillColor: '#93c5fd',
                fillOpacity: 0.2,
                radius: 200
            }).addTo(this.map);
        }
        
        this.showNotification(`Tracking ${vehicle.name}`, 'success');
    }

    updateStats() {
        const totalVehicles = this.vehicles.length;
        const totalPassengers = this.vehicles.reduce((sum, v) => sum + v.passengers, 0);
        const availableVehicles = this.vehicles.filter(v => v.status === 'available').length;
        const onTimeRate = Math.round((availableVehicles / totalVehicles) * 100);
        
        // Update DOM elements
        const totalVehiclesEl = document.getElementById('total-vehicles');
        const totalPassengersEl = document.getElementById('total-passengers');
        const onTimeRateEl = document.getElementById('on-time-rate');
        
        if (totalVehiclesEl) totalVehiclesEl.textContent = totalVehicles;
        if (totalPassengersEl) totalPassengersEl.textContent = totalPassengers.toLocaleString();
        if (onTimeRateEl) onTimeRateEl.textContent = onTimeRate.toFixed(1) + '%';
    }

    startLiveUpdates() {
        // Update vehicles every 10 seconds
        setInterval(() => {
            this.updateVehiclePositions();
            if (this.map) {
                this.addVehicleMarkers(this.map);
            }
            if (this.liveMap) {
                this.addVehicleMarkers(this.liveMap);
            }
            this.updateVehiclesTable();
            this.updateStats();
        }, 10000);
    }

    updateVehiclePositions() {
        this.vehicles.forEach(vehicle => {
            // Simulate movement
            const latChange = (Math.random() - 0.5) * 0.005;
            const lngChange = (Math.random() - 0.5) * 0.005;
            
            vehicle.lat += latChange;
            vehicle.lng += lngChange;
            
            // Keep within bounds
            vehicle.lat = Math.max(-1.35, Math.min(-1.15, vehicle.lat));
            vehicle.lng = Math.max(36.70, Math.min(36.95, vehicle.lng));
            
            // Update passengers
            const passengerChange = Math.floor(Math.random() * 3) - 1;
            vehicle.passengers = Math.max(1, Math.min(vehicle.capacity, vehicle.passengers + passengerChange));
            
            // Update speed
            const speedChange = Math.floor(Math.random() * 6) - 3;
            vehicle.speed = Math.max(20, Math.min(80, vehicle.speed + speedChange));
            
            // Update status (10% chance)
            if (Math.random() > 0.9) {
                vehicle.status = vehicle.status === 'available' ? 'busy' : 'available';
            }
            
            // Update ETA
            const baseTime = vehicle.type === 'bus' ? 15 : 10;
            const timeVariation = Math.floor(Math.random() * 8);
            vehicle.eta = Math.max(5, baseTime + timeVariation - Math.floor(vehicle.speed / 10)) + ' min';
            
            // Update timestamp
            vehicle.lastUpdate = new Date();
        });
    }

    addLandmarks(mapInstance) {
        const landmarks = [
            {
                name: "Nairobi CBD",
                coords: [-1.286389, 36.817223],
                icon: "🏢",
                type: "commercial"
            },
            {
                name: "JKIA Airport",
                coords: [-1.3192, 36.9278],
                icon: "✈️",
                type: "transport"
            },
            {
                name: "Westlands",
                coords: [-1.2675, 36.8064],
                icon: "🏬",
                type: "commercial"
            },
            {
                name: "Karen",
                coords: [-1.3200, 36.7100],
                icon: "🏡",
                type: "residential"
            },
            {
                name: "Kasarani",
                coords: [-1.2200, 36.8900],
                icon: "🏟️",
                type: "stadium"
            }
        ];
        
        landmarks.forEach(landmark => {
            L.marker(landmark.coords)
                .addTo(mapInstance)
                .bindPopup(`
                    <strong>${landmark.icon} ${landmark.name}</strong><br>
                    Type: ${landmark.type}<br>
                    <small>Major transport hub</small>
                `);
        });
    }

    addMajorRoutes(mapInstance) {
        const routes = [
            {
                name: "Thika Road",
                color: "#3b82f6",
                coordinates: [
                    [-1.286, 36.817], // CBD
                    [-1.250, 36.830], // Pangani
                    [-1.220, 36.860], // Kasarani
                    [-1.200, 36.880]  // Thika
                ]
            },
            {
                name: "Mombasa Road",
                color: "#10b981",
                coordinates: [
                    [-1.286, 36.817], // CBD
                    [-1.300, 36.800], // Industrial Area
                    [-1.320, 36.780], // Embakasi
                    [-1.350, 36.750]  // JKIA
                ]
            },
            {
                name: "Ngong Road",
                color: "#f59e0b",
                coordinates: [
                    [-1.286, 36.817], // CBD
                    [-1.300, 36.790], // Ngara
                    [-1.310, 36.770], // Adams Arcade
                    [-1.320, 36.750]  // Karen
                ]
            }
        ];
        
        routes.forEach(route => {
            L.polyline(route.coordinates, {
                color: route.color,
                weight: 4,
                opacity: 0.7,
                dashArray: '10, 5'
            }).addTo(mapInstance).bindPopup(`<b>${route.name}</b><br>Major transport corridor`);
        });
    }

    centerMapOnNairobi() {
        if (this.map) {
            this.map.setView([-1.286389, 36.817223], 12);
            this.showNotification('Centered on Nairobi CBD', 'info');
        }
    }

    refreshDashboardData() {
        this.showNotification('Refreshing data...', 'info');
        this.updateVehiclePositions();
        if (this.map) {
            this.addVehicleMarkers(this.map);
        }
        this.updateVehiclesTable();
        this.updateStats();
        setTimeout(() => {
            this.showNotification('Data refreshed successfully', 'success');
        }, 500);
    }

    addNewVehicle() {
        const newId = this.vehicles.length + 1;
        const types = ['bus', 'matatu'];
        const routes = [
            'CBD → Westlands',
            'CBD → Karen',
            'Westlands → Kasarani',
            'Karen → CBD',
            'CBD → Embakasi',
            'Kasarani → Westlands'
        ];
        const drivers = [
            'Michael Kimani',
            'Susan Akinyi',
            'Robert Odhiambo',
            'Jane Wambui',
            'Thomas Okoth',
            'Mary Atieno'
        ];
        
        const newVehicle = {
            id: newId,
            name: `${Math.random() > 0.5 ? 'Bus' : 'Matatu'} ${100 + newId}`,
            type: types[Math.floor(Math.random() * types.length)],
            route: routes[Math.floor(Math.random() * routes.length)],
            capacity: Math.random() > 0.5 ? 32 : 14,
            passengers: Math.floor(Math.random() * 10) + 5,
            lat: -1.28 + (Math.random() - 0.5) * 0.05,
            lng: 36.82 + (Math.random() - 0.5) * 0.05,
            speed: Math.floor(Math.random() * 30) + 30,
            eta: Math.floor(Math.random() * 20) + 5 + ' min',
            status: Math.random() > 0.3 ? 'available' : 'busy',
            driver: drivers[Math.floor(Math.random() * drivers.length)],
            lastUpdate: new Date()
        };
        
        this.vehicles.push(newVehicle);
        if (this.map) {
            this.addVehicleMarkers(this.map);
        }
        if (this.liveMap) {
            this.addVehicleMarkers(this.liveMap);
        }
        this.updateVehiclesTable();
        this.updateStats();
        
        this.showNotification(`Added new vehicle: ${newVehicle.name}`, 'success');
    }

    // ============ LIVE MAP ============
    initLiveMap() {
        // Live map buttons
        document.getElementById('live-locate-me')?.addEventListener('click', () => {
            if (this.liveMap) {
                this.liveMap.setView([-1.286389, 36.817223], 13);
            }
        });
        
        document.getElementById('live-zoom-in')?.addEventListener('click', () => {
            if (this.liveMap) this.liveMap.zoomIn();
        });
        
        document.getElementById('live-zoom-out')?.addEventListener('click', () => {
            if (this.liveMap) this.liveMap.zoomOut();
        });
        
        document.getElementById('show-all-vehicles')?.addEventListener('click', () => {
            this.showAllVehicles();
        });
    }

    initLiveMapMap() {
        const nairobiCenter = [-1.286389, 36.817223];
        
        // Create live map
        this.liveMap = L.map('live-map').setView(nairobiCenter, 13);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.liveMap);
        
        // Add landmarks and routes
        this.addLandmarks(this.liveMap);
        this.addMajorRoutes(this.liveMap);
        
        // Add vehicle markers
        this.addVehicleMarkers(this.liveMap);
    }

    showAllVehicles() {
        if (this.liveMap && this.vehicles.length > 0) {
            const bounds = L.latLngBounds(this.vehicles.map(v => [v.lat, v.lng]));
            this.liveMap.fitBounds(bounds);
            this.showNotification('Showing all vehicles on map', 'info');
        }
    }

    // ============ ROUTE PLANNER ============
    initRoutePlanner() {
        document.getElementById('find-route')?.addEventListener('click', () => {
            this.findRoute();
        });
        
        document.getElementById('save-route')?.addEventListener('click', () => {
            this.saveRoute();
        });
    }

    findRoute() {
        const from = document.getElementById('from-location').value;
        const to = document.getElementById('to-location').value;
        const transportType = document.getElementById('transport-type').value;
        
        if (!from || !to) {
            this.showNotification('Please select both starting point and destination', 'warning');
            return;
        }
        
        if (from === to) {
            this.showNotification('Starting point and destination cannot be the same', 'warning');
            return;
        }
        
        this.showNotification('Finding best routes...', 'info');
        
        // Simulate route calculation
        setTimeout(() => {
            this.displayRouteOptions(from, to, transportType);
        }, 1000);
    }

    displayRouteOptions(from, to, transportType) {
        const routeOptions = [
            {
                id: 1,
                name: "Fastest Route",
                time: "25 min",
                distance: "8.2 km",
                fare: "KES 80",
                stops: 12,
                description: "Direct route with minimal stops"
            },
            {
                id: 2,
                name: "Most Efficient",
                time: "30 min",
                distance: "7.8 km",
                fare: "KES 70",
                stops: 15,
                description: "Balanced route with good coverage"
            },
            {
                id: 3,
                name: "Scenic Route",
                time: "35 min",
                distance: "9.5 km",
                fare: "KES 90",
                stops: 8,
                description: "Fewer stops, better views"
            }
        ];
        
        const container = document.getElementById('route-options');
        container.innerHTML = '';
        
        routeOptions.forEach(route => {
            const option = document.createElement('div');
            option.className = 'route-option';
            option.innerHTML = `
                <div>
                    <input type="radio" name="route" id="route-${route.id}" value="${route.id}">
                </div>
                <div style="flex: 1;">
                    <h4 style="margin: 0 0 5px 0;">${route.name}</h4>
                    <p style="margin: 0 0 10px 0; color: #64748b;">${route.description}</p>
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; font-size: 14px;">
                        <div><i class="fas fa-clock"></i> ${route.time}</div>
                        <div><i class="fas fa-road"></i> ${route.distance}</div>
                        <div><i class="fas fa-money-bill"></i> ${route.fare}</div>
                        <div><i class="fas fa-map-marker-alt"></i> ${route.stops} stops</div>
                    </div>
                </div>
            `;
            
            const radio = option.querySelector('input');
            radio.addEventListener('change', () => {
                this.showRouteDetails(route);
            });
            
            container.appendChild(option);
        });
        
        this.showNotification(`Found ${routeOptions.length} routes from ${from} to ${to}`, 'success');
    }

    showRouteDetails(route) {
        document.getElementById('route-details').style.display = 'block';
        document.getElementById('route-summary').innerHTML = `
            <p><strong>${route.name}</strong></p>
            <p>Time: ${route.time}</p>
            <p>Distance: ${route.distance}</p>
            <p>Fare: ${route.fare}</p>
            <p>Stops: ${route.stops}</p>
            <p>${route.description}</p>
        `;
    }

    saveRoute() {
        this.showNotification('Route saved to favorites', 'success');
    }

    // ============ ANALYTICS ============
    initAnalytics() {
        // Create passenger chart
        this.createPassengerChart();
    }

    createPassengerChart() {
        const canvas = document.getElementById('passenger-chart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        
        // Sample data for passenger trends
        const hours = ['6 AM', '8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM'];
        const passengers = [120, 450, 320, 280, 210, 380, 520, 180];
        
        // Create gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.1)');
        
        // Draw chart
        ctx.beginPath();
        ctx.moveTo(50, 250);
        
        passengers.forEach((count, index) => {
            const x = 50 + (index * 70);
            const y = 250 - (count / 600 * 200);
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
            
            // Draw data point
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#3b82f6';
            ctx.fill();
            
            // Draw hour labels
            ctx.fillStyle = '#64748b';
            ctx.font = '12px Poppins';
            ctx.fillText(hours[index], x - 15, 270);
            
            // Draw passenger count
            ctx.fillStyle = '#1e293b';
            ctx.fillText(count, x - 10, y - 10);
        });
        
        // Fill area under line
        ctx.lineTo(50 + (7 * 70), 250);
        ctx.lineTo(50, 250);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Draw line
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Add chart title
        ctx.fillStyle = '#1e293b';
        ctx.font = '14px Poppins';
        ctx.fillText('Passengers per Hour', 50, 40);
    }

    // ============ SETTINGS ============
    initSettings() {
        document.getElementById('save-settings')?.addEventListener('click', () => {
            this.saveSettings();
        });
        
        // Load saved settings
        this.loadSettings();
    }

    saveSettings() {
        const settings = {
            emailNotifications: document.getElementById('email-notifications').checked,
            pushNotifications: document.getElementById('push-notifications').checked,
            systemAlerts: document.getElementById('system-alerts').checked,
            defaultZoom: document.getElementById('default-zoom').value,
            mapRefresh: document.getElementById('map-refresh').value,
            dataRetention: document.getElementById('data-retention').value,
            autoExport: document.getElementById('auto-export').checked,
            theme: document.getElementById('theme').value,
            language: document.getElementById('language').value
        };
        
        // In a real app, you would save to localStorage or backend
        localStorage.setItem('transitAppSettings', JSON.stringify(settings));
        
        this.showNotification('Settings saved successfully', 'success');
    }

    loadSettings() {
        const saved = localStorage.getItem('transitAppSettings');
        if (saved) {
            const settings = JSON.parse(saved);
            
            // Apply settings to form
            document.getElementById('email-notifications').checked = settings.emailNotifications;
            document.getElementById('push-notifications').checked = settings.pushNotifications;
            document.getElementById('system-alerts').checked = settings.systemAlerts;
            document.getElementById('default-zoom').value = settings.defaultZoom;
            document.getElementById('map-refresh').value = settings.mapRefresh;
            document.getElementById('data-retention').value = settings.dataRetention;
            document.getElementById('auto-export').checked = settings.autoExport;
            document.getElementById('theme').value = settings.theme;
            document.getElementById('language').value = settings.language;
        }
    }

    // ============ HELP ============
    initHelp() {
        // Help section doesn't need special initialization
    }

    // ============ NOTIFICATIONS ============
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'desktop-notification';
        
        let icon = 'ℹ️';
        let bgColor = '#3b82f6';
        
        switch(type) {
            case 'success':
                icon = '✅';
                bgColor = '#10b981';
                break;
            case 'warning':
                icon = '⚠️';
                bgColor = '#f59e0b';
                break;
            case 'error':
                icon = '❌';
                bgColor = '#ef4444';
                break;
        }
        
        notification.innerHTML = `
            <span style="margin-right: 10px;">${icon}</span>
            <span>${message}</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 60px;
            right: 30px;
            background: ${bgColor};
            color: white;
            padding: 12px 24px;
            border-radius: 10px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.2);
            z-index: 9999;
            animation: slideIn 0.3s ease;
            display: flex;
            align-items: center;
            font-weight: 500;
            max-width: 400px;
        `;
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { right: -100px; opacity: 0; }
                to { right: 30px; opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
                if (style.parentNode) {
                    style.remove();
                }
            }, 300);
        }, 3000);
    }
}

// Initialize the app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new NairobiTransitDesktop();
    window.app = app; // Make app available globally
});