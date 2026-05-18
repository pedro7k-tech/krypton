document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('krypton-form');
    const formContainer = document.querySelector('.form-container');
    const successSection = document.getElementById('success-section');
    const userNameDisplay = document.getElementById('user-name-display');
    const mapSection = document.getElementById('map-section');

    // Initialize map
    if (document.getElementById('map')) {
        const map = L.map('map', {
            zoomControl: false,
            attributionControl: false,
            scrollWheelZoom: false,
            doubleClickZoom: false,
            touchZoom: false,
            boxZoom: false,
            keyboard: false,
            dragging: false
        }).setView([-3.03, -40.16], 10);

        L.tileLayer(
            'https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png',
            {
                subdomains: 'abcd',
                maxZoom: 20
            }
        ).addTo(map);

        const cities = [
            { name: "Cruz", coords: [-2.92, -40.17] },
            { name: "Bela Cruz", coords: [-3.05, -40.17] },
            { name: "Marco", coords: [-3.12, -40.15] }
        ];

        cities.forEach(city => {
            const icon = L.divIcon({
                className: '',
                html: `
                    <div style="display:flex;flex-direction:column;align-items:center;">
                        <div class="city-marker"></div>
                        <div class="city-label">${city.name}</div>
                    </div>
                `,
                iconSize: [120, 60],
                iconAnchor: [60, 30]
            });
            L.marker(city.coords, { icon }).addTo(map);
        });

    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const userName = document.getElementById('name').value;
        const btn = document.querySelector('.submit-btn');
        const originalText = btn.textContent;
        
        btn.textContent = 'ENVIANDO...';
        btn.style.opacity = '0.8';
        btn.disabled = true;

        setTimeout(() => {
            // Get the first name
            const firstName = userName.split(' ')[0];
            userNameDisplay.textContent = firstName;
            
            formContainer.style.display = 'none';
            if (mapSection) mapSection.style.display = 'none';
            successSection.style.display = 'block';
            
            // Optional reset if they reload the page
            form.reset();
            btn.textContent = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
        }, 1500);
    });
});
