// Catalog specific functionality

// Product specifications database
const productSpecs = {
    'PH001': {
        name: 'Pillar Fire Hydrant',
        specifications: [
            'Material: Cast Iron Body with Bronze Internals',
            'Outlets: 2.5" & 4" NST Threads',
            'Working Pressure: 150 PSI',
            'Test Pressure: 300 PSI',
            'Operating Nut: Pentagon 1.5" Hex',
            'Drain: Automatic with Check Valve',
            'Height: 24" Above Ground',
            'Burial Depth: 4 feet minimum',
            'Standards: UL Listed, FM Approved',
            'Coating: Red Enamel Paint'
        ]
    },
    'WH001': {
        name: 'Wall Mount Hydrant',
        specifications: [
            'Material: Cast Iron with Bronze Valve',
            'Outlets: 1.5" & 2.5" NST Threads',
            'Working Pressure: 175 PSI',
            'Test Pressure: 350 PSI',
            'Cabinet: Steel with Glass Door',
            'Hose: 50 feet of 1.5" canvas hose',
            'Nozzle: Adjustable fog/stream nozzle',
            'Valve: Ball valve with lever handle',
            'Standards: UL Listed, NFPA 14',
            'Mounting: Wall or recess mount'
        ]
    },
    'EP001': {
        name: 'Electric Fire Pump',
        specifications: [
            'Capacity: 500 GPM at 125 PSI',
            'Motor: 75 HP, 460V, 3 Phase',
            'Pump Type: Horizontal Split Case',
            'Controller: UL Listed Fire Pump Controller',
            'Materials: Cast Iron Volute, Bronze Impeller',
            'Coupling: Flexible Coupling',
            'Base: Steel Base Plate',
            'Pressure Switch: Automatic start/stop',
            'Standards: UL Listed, NFPA 20',
            'Efficiency: 85% BEP'
        ]
    },
    'DP001': {
        name: 'Diesel Fire Pump',
        specifications: [
            'Capacity: 750 GPM at 150 PSI',
            'Engine: Diesel, 4 Cylinder Turbo',
            'Fuel Tank: 500 gallon capacity',
            'Pump Type: Horizontal Split Case',
            'Controller: Diesel Engine Controller',
            'Materials: Cast Iron Construction',
            'Cooling: Radiator with Engine Fan',
            'Starting: Electric & Manual Start',
            'Standards: UL Listed, NFPA 20',
            'Runtime: 8 hours at full load'
        ]
    },
    'GV001': {
        name: 'Gate Valve',
        specifications: [
            'Material: Bronze Body and Bonnet',
            'Sizes: 4" and 6" Flanged Ends',
            'Pressure Rating: 200 PSI',
            'Seat: Non-rising Stem',
            'Handwheel: Cast Iron',
            'Gaskets: EPDM Rubber',
            'Bolting: Stainless Steel',
            'Standards: UL Listed, AWWA C515',
            'End Connections: 150# RF Flanges',
            'Operation: Manual Handwheel'
        ]
    },
    'CV001': {
        name: 'Check Valve',
        specifications: [
            'Type: Swing Check Valve',
            'Material: Bronze Body',
            'Sizes: 2", 3", 4", 6", 8"',
            'Pressure Rating: 200 PSI',
            'Disc: Bronze with Renewable Seat',
            'Hinge Pin: Stainless Steel',
            'End Connections: Flanged or Threaded',
            'Standards: UL Listed',
            'Flow Direction: Horizontal or Vertical',
            'Seat: Replaceable Bronze'
        ]
    },
    'HW001': {
        name: 'Hydrant Wrench',
        specifications: [
            'Head: Pentagon 1.5" Opening',
            'Material: Forged Carbon Steel',
            'Length: 15 inches',
            'Handle: Ergonomic Grip',
            'Finish: Black Oxide Coating',
            'Weight: 3.5 pounds',
            'Standards: NFPA Compatible',
            'Application: Pillar Hydrant Operation',
            'Durability: Heavy Duty Construction',
            'Storage: Hanging Eye'
        ]
    },
    'PG001': {
        name: 'Pressure Gauge',
        specifications: [
            'Range: 0-300 PSI',
            'Dial Size: 4 inch',
            'Accuracy: ±2% Full Scale',
            'Case: Stainless Steel',
            'Fill: Glycerin Filled',
            'Connection: 1/4" NPT Bottom',
            'Pointer: Black with Red Zone',
            'Crystal: Tempered Glass',
            'Standards: ASME B40.100',
            'Temperature Range: -40°F to 160°F'
        ]
    }
};

// Category filtering
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter products
            productCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.3s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Initialize RFQ counter
    updateRFQCounter();
});

// RFQ Cart Management
function addToRFQ(product) {
    // Check if item already in cart
    const existingItem = rfqCart.find(item => item.id === product.id);
    if (existingItem) {
        showNotification('Item already in RFQ cart');
        return;
    }

    rfqCart.push(product);
    localStorage.setItem('rfqCart', JSON.stringify(rfqCart));
    updateRFQCounter();
    updateRFQSummary();
    showNotification('Item added to RFQ cart');
}

function updateRFQCounter() {
    const counters = document.querySelectorAll('.rfq-counter');
    counters.forEach(counter => {
        counter.textContent = rfqCart.length;
        counter.style.display = rfqCart.length > 0 ? 'inline' : 'none';
    });

    // Show/hide RFQ summary section
    const rfqSummary = document.getElementById('rfq-summary');
    if (rfqCart.length > 0) {
        rfqSummary.style.display = 'block';
    } else {
        rfqSummary.style.display = 'none';
    }
}

function updateRFQSummary() {
    const rfqItems = document.getElementById('rfq-items');
    rfqItems.innerHTML = '';

    rfqCart.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'rfq-item';
        itemDiv.innerHTML = `
            <div class="rfq-item-info">
                <h4>${item.name}</h4>
                <p>Category: ${item.category}</p>
            </div>
            <button class="btn btn-outline small" onclick="removeFromRFQ(${index})">Remove</button>
        `;
        rfqItems.appendChild(itemDiv);
    });
}

function removeFromRFQ(index) {
    rfqCart.splice(index, 1);
    localStorage.setItem('rfqCart', JSON.stringify(rfqCart));
    updateRFQCounter();
    updateRFQSummary();
    showNotification('Item removed from RFQ cart');
}

function clearRFQ() {
    rfqCart = [];
    localStorage.setItem('rfqCart', JSON.stringify(rfqCart));
    updateRFQCounter();
    updateRFQSummary();
    showNotification('RFQ cart cleared');
}

function proceedToRFQ() {
    // Store RFQ items and redirect to contact form
    localStorage.setItem('rfqItems', JSON.stringify(rfqCart));
    window.location.href = 'contact.html?type=rfq';
}

// Product specifications modal
function showSpecs(productId) {
    const modal = document.getElementById('specs-modal');
    const specsContent = document.getElementById('specs-content');
    const product = productSpecs[productId];

    if (product) {
        specsContent.innerHTML = `
            <h2>${product.name}</h2>
            <h3>Technical Specifications</h3>
            <ul class="specs-list">
                ${product.specifications.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
            <div class="specs-actions">
                <button class="btn btn-primary" onclick="addToRFQ({id: '${productId}', name: '${product.name}', category: 'equipment'})">Add to RFQ</button>
                <button class="btn btn-secondary" onclick="downloadSpec('${productId}')">Download Datasheet</button>
            </div>
        `;
        modal.style.display = 'block';
    }
}

function closeModal() {
    const modal = document.getElementById('specs-modal');
    modal.style.display = 'none';
}

function downloadSpec(productId) {
    // In a real application, this would download a PDF specification sheet
    showNotification('Specification download feature coming soon');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('specs-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Search functionality
function searchProducts(query) {
    const productCards = document.querySelectorAll('.product-card');
    const searchTerm = query.toLowerCase();

    productCards.forEach(card => {
        const productName = card.querySelector('h3').textContent.toLowerCase();
        const productDescription = card.querySelector('.product-description').textContent.toLowerCase();

        if (productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Load RFQ from localStorage on page load
document.addEventListener('DOMContentLoaded', function() {
    rfqCart = JSON.parse(localStorage.getItem('rfqCart')) || [];
    updateRFQCounter();
    updateRFQSummary();
});