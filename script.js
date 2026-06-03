document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. SCROLL TRIGGERED NAVBAR TRANSFORMATION
    // ==========================================================================
    const navbar = document.getElementById("main-navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }
        
        // Dynamic Active State on Nav Links while Scrolling
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check on page load

    // ==========================================================================
    // 2. MOBILE DRAWER TOGGLE (ACCESSIBILITY COMPLIANT)
    // ==========================================================================
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const menuClose = document.getElementById("mobile-menu-close");
    const menuDrawer = document.getElementById("mobile-menu-drawer");
    const drawerOverlay = document.getElementById("mobile-drawer-overlay");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    const openDrawer = () => {
        menuDrawer.classList.add("open");
        menuToggle.classList.add("mobile-drawer-open-button");
        menuToggle.setAttribute("aria-expanded", "true");
        menuDrawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    };

    const closeDrawer = () => {
        menuDrawer.classList.remove("open");
        menuToggle.classList.remove("mobile-drawer-open-button");
        menuToggle.setAttribute("aria-expanded", "false");
        menuDrawer.setAttribute("aria-hidden", "true");
        document.body.style.overflow = ""; // Re-enable background scroll
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuDrawer.classList.contains("open");
        if (isOpen) {
            closeDrawer();
        } else {
            openDrawer();
        }
    });

    menuClose.addEventListener("click", closeDrawer);
    drawerOverlay.addEventListener("click", closeDrawer);

    // Close mobile drawer when link is clicked
    drawerLinks.forEach(link => {
        link.addEventListener("click", closeDrawer);
    });

    // ==========================================================================
    // 3. INTERSECTION OBSERVER FOR SCROLL REVEAL ANIMATIONS
    // ==========================================================================
    const revealElements = document.querySelectorAll(".scroll-reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Unobserve once animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of element is in view
        rootMargin: "0px 0px -50px 0px" // Slight offset for better feel
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================================================
    // 4. INTERACTIVE MENU TABS FILTERING
    // ==========================================================================
    const menuTabs = document.querySelectorAll(".menu-tab");
    const menuColumns = document.querySelectorAll(".menu-column");

    menuTabs.forEach(tab => {
        tab.addEventListener("click", (e) => {
            const selectedFilter = e.target.getAttribute("data-filter");

            // Update Tab Active Status
            menuTabs.forEach(t => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            e.target.classList.add("active");
            e.target.setAttribute("aria-selected", "true");

            // Filter Columns with Fade Out / Fade In Effect
            menuColumns.forEach(column => {
                const category = column.getAttribute("data-category");
                
                // Fade out
                column.style.opacity = "0";
                column.style.transform = "translateY(10px)";
                
                setTimeout(() => {
                    if (selectedFilter === "all" || selectedFilter === category) {
                        column.classList.remove("hidden");
                        // Trigger reflow/repaint to apply fade in
                        column.offsetHeight; 
                        column.style.opacity = "1";
                        column.style.transform = "translateY(0)";
                    } else {
                        column.classList.add("hidden");
                    }
                }, 300); // Match transit timing
            });
        });
    });

    // Smooth transition between tabs spacing
    const menuGrid = document.getElementById("menu-grid");
    revealObserver.observe(menuGrid);

    // ==========================================================================
    // 5. INTERACTIVE LEAFLET MAP INITIALIZATION (INDIRANAGAR, BENGALURU)
    // ==========================================================================
    const initMap = () => {
        const mapContainer = document.getElementById("map");
        if (!mapContainer) return;

        // Position: Indiranagar, Bengaluru
        const lat = 12.97189;
        const lon = 77.64115;
        const zoomLevel = 16;

        // Initialize map
        const map = L.map('map', {
            scrollWheelZoom: false, // Disable scroll zoom for better user scrolling experience
            dragging: !L.Browser.mobile, // Disable drag on mobile to prevent blocking page scroll
            tap: !L.Browser.mobile
        }).setView([lat, lon], zoomLevel);

        // Warm, light map tile layer matching the restaurant style (CartoDB Positron)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        // Custom Marker
        const marker = L.marker([lat, lon]).addTo(map);

        // Custom Popup Content
        const popupContent = `
            <div>
                <h4>The Pizza Yard</h4>
                <p>Plot 482, 100 Feet Rd, Indiranagar, Bengaluru</p>
                <p style="margin-top: 4px !important;"><strong>Call:</strong> +91 80 4920 1234</p>
            </div>
        `;
        marker.bindPopup(popupContent).openPopup();
        
        // Ensure map is properly resized if container size changes
        setTimeout(() => {
            map.invalidateSize();
        }, 500);
    };

    // Run map initialization
    initMap();

});
