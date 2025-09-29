// Portfolio functionality

// Project data
const projectData = {
    'project1': {
        title: 'Makati Business Center',
        location: 'Makati City, Metro Manila',
        year: '2024',
        category: 'Commercial Office Building',
        overview: 'Complete fire hydrant system installation for a 25-story modern office building in the heart of Makati\'s central business district.',
        challenges: [
            'High-rise building requiring adequate water pressure on all floors',
            'Limited space for pump room installation',
            'Coordination with other building systems during construction',
            'Meeting strict commercial building fire safety regulations'
        ],
        solutions: [
            'Installed dual electric fire pumps with automatic backup system',
            'Designed efficient pump room layout to maximize space utilization',
            'Coordinated installation schedule with general contractor',
            'Provided comprehensive testing and certification documentation'
        ],
        scope: [
            'Fire pump installation and commissioning',
            'Complete hydrant network throughout all floors',
            'Pressure testing and flow verification',
            'Staff training on system operation',
            'Full compliance certification and documentation'
        ],
        results: [
            'System passed all pressure and flow tests',
            'Full BFP (Bureau of Fire Protection) certification obtained',
            'Zero deficiencies in final inspection',
            'Client satisfied with professional installation and service'
        ]
    },
    'project2': {
        title: 'SM Shopping Mall',
        location: 'Quezon City, Metro Manila',
        year: '2024',
        category: 'Retail Complex',
        overview: 'Comprehensive fire safety system upgrade for a major shopping mall, including hydrant system replacement and capacity expansion.',
        challenges: [
            'Upgrading system while mall remained operational',
            'Large complex area requiring extensive coverage',
            'Integration with existing mall fire safety infrastructure',
            'Minimizing disruption to tenant operations'
        ],
        solutions: [
            'Phased installation approach to maintain mall operations',
            'Upgraded to higher capacity pump system',
            'Integrated new hydrants with existing sprinkler systems',
            'Coordinated work during off-hours to minimize disruption'
        ],
        scope: [
            'Complete hydrant system replacement',
            'Pump room expansion and upgrade',
            'New distribution network installation',
            'Integration with mall\'s central fire command center',
            'Emergency response protocol development'
        ],
        results: [
            'Increased fire protection coverage by 40%',
            'Reduced response time for emergency scenarios',
            'Enhanced integration with mall security systems',
            'Successful completion with zero operational disruptions'
        ]
    },
    'project3': {
        title: 'Manufacturing Facility',
        location: 'Laguna, CALABARZON',
        year: '2023',
        category: 'Industrial Manufacturing',
        overview: 'Industrial-grade fire protection system for automotive parts manufacturing facility with specialized requirements.',
        challenges: [
            'High-risk industrial environment with flammable materials',
            'Need for zone-based fire protection control',
            'Integration with manufacturing process safety systems',
            'Compliance with industrial fire safety standards'
        ],
        solutions: [
            'Designed zone-controlled fire suppression system',
            'Installed industrial-grade high-pressure pumps',
            'Integrated with facility\'s safety shutdown systems',
            'Provided specialized training for plant safety personnel'
        ],
        scope: [
            'Industrial fire pump system installation',
            'Zone-controlled hydrant network',
            'Emergency shutdown integration',
            'Specialized valve and control systems',
            'Comprehensive safety training program'
        ],
        results: [
            'Achieved compliance with all industrial safety standards',
            'Integrated seamlessly with existing safety systems',
            'Reduced insurance premiums due to enhanced safety measures',
            'Client reported improved confidence in facility safety'
        ]
    },
    'project4': {
        title: 'Petrochemical Plant',
        location: 'Bataan, Central Luzon',
        year: '2023',
        category: 'Petrochemical Industrial',
        overview: 'Specialized fire suppression system for hazardous chemical processing facility with the highest safety requirements.',
        challenges: [
            'Extremely hazardous environment with chemical risks',
            'Need for explosion-proof equipment and systems',
            'Compliance with international petrochemical safety standards',
            'Integration with existing hazmat response protocols'
        ],
        solutions: [
            'Installed explosion-proof fire protection equipment',
            'Designed redundant safety systems with multiple backups',
            'Integrated with facility\'s hazmat emergency response systems',
            'Provided specialized hazmat fire safety training'
        ],
        scope: [
            'Explosion-proof fire pump installation',
            'Hazmat-compatible hydrant systems',
            'Emergency response protocol integration',
            'Specialized safety equipment and controls',
            'Advanced training for emergency response teams'
        ],
        results: [
            'Exceeded all international safety standards',
            'Successfully integrated with complex safety infrastructure',
            'Enhanced emergency response capabilities',
            'Achieved certification from international safety organizations'
        ]
    },
    'project5': {
        title: 'Luxury Condominium',
        location: 'Bonifacio Global City, Taguig',
        year: '2024',
        category: 'Residential High-Rise',
        overview: 'Fire safety system for premium 40-story residential tower with emphasis on aesthetic integration and resident safety.',
        challenges: [
            'High-rise residential building requiring reliable water pressure',
            'Aesthetic integration with luxury interior design',
            'Coordination with residential construction schedule',
            'Meeting residential building safety codes'
        ],
        solutions: [
            'Designed aesthetically pleasing hydrant installations',
            'Installed quiet-operation pump systems for resident comfort',
            'Coordinated closely with interior designers and architects',
            'Provided discreet but effective fire protection coverage'
        ],
        scope: [
            'Residential fire pump system',
            'Aesthetically integrated hydrant network',
            'Underground parking fire protection',
            'Resident safety education program',
            'Ongoing maintenance contract'
        ],
        results: [
            'Seamless integration with luxury interior design',
            'Full compliance with residential safety codes',
            'Positive feedback from residents and management',
            'Enhanced property value through superior safety features'
        ]
    },
    'project6': {
        title: 'Residential Complex',
        location: 'Pasig City, Metro Manila',
        year: '2023',
        category: 'Multi-Building Residential',
        overview: 'Multi-building residential complex with centralized fire protection system serving multiple residential towers.',
        challenges: [
            'Coordinating fire protection across multiple buildings',
            'Centralized system design for efficiency',
            'Ensuring adequate pressure for all buildings',
            'Community-wide safety coordination'
        ],
        solutions: [
            'Designed centralized pump system serving all buildings',
            'Installed distribution network connecting all towers',
            'Created community-wide emergency response protocols',
            'Provided comprehensive resident safety education'
        ],
        scope: [
            'Central pump station installation',
            'Multi-building distribution network',
            'Individual building hydrant systems',
            'Community emergency response planning',
            'Resident safety training programs'
        ],
        results: [
            'Efficient centralized system reducing overall costs',
            'Enhanced safety coordination across entire community',
            'Streamlined maintenance and monitoring',
            'High resident satisfaction with safety measures'
        ]
    },
    'project7': {
        title: 'Medical Center',
        location: 'Marikina City, Metro Manila',
        year: '2024',
        category: 'Healthcare Facility',
        overview: 'Hospital fire safety system with specialized protection for critical care areas and patient safety protocols.',
        challenges: [
            'Critical care areas requiring uninterrupted operation',
            'Patient safety during emergency situations',
            'Integration with medical equipment and systems',
            'Compliance with healthcare facility safety standards'
        ],
        solutions: [
            'Designed redundant systems for critical care areas',
            'Installed patient-safe evacuation support systems',
            'Integrated with hospital\'s medical emergency protocols',
            'Provided specialized training for medical staff'
        ],
        scope: [
            'Healthcare-grade fire protection system',
            'Critical care area specialized protection',
            'Patient evacuation support systems',
            'Medical staff emergency training',
            'Integration with hospital emergency protocols'
        ],
        results: [
            'Enhanced patient safety during emergencies',
            'Seamless integration with medical operations',
            'Full compliance with healthcare safety regulations',
            'Improved hospital emergency response capabilities'
        ]
    },
    'project8': {
        title: 'University Campus',
        location: 'Diliman, Quezon City',
        year: '2023',
        category: 'Educational Institution',
        overview: 'Campus-wide fire protection system upgrade covering multiple academic buildings and student facilities.',
        challenges: [
            'Multiple buildings with different fire protection needs',
            'Large student population requiring comprehensive safety',
            'Coordination across various academic departments',
            'Budget considerations for educational institution'
        ],
        solutions: [
            'Designed cost-effective campus-wide system',
            'Prioritized high-occupancy buildings and dormitories',
            'Created comprehensive student safety education program',
            'Phased implementation to manage budget constraints'
        ],
        scope: [
            'Multi-building fire protection upgrade',
            'Student dormitory safety enhancement',
            'Academic building fire protection',
            'Campus-wide emergency response coordination',
            'Student and staff safety training programs'
        ],
        results: [
            'Improved safety for thousands of students and staff',
            'Cost-effective solution within educational budget',
            'Enhanced campus emergency response capabilities',
            'Positive feedback from university administration and students'
        ]
    }
};

document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    // Category filtering
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter projects
            projectCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.3s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Initialize animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            }
        });
    }, observerOptions);

    projectCards.forEach(card => {
        observer.observe(card);
    });
});

// Project modal functionality
function openProject(projectId) {
    const modal = document.getElementById('project-modal');
    const projectDetails = document.getElementById('project-details');
    const project = projectData[projectId];

    if (project) {
        projectDetails.innerHTML = `
            <div class="project-detail-header">
                <h2>${project.title}</h2>
                <div class="project-meta">
                    <span class="meta-item"><i class="fas fa-map-marker-alt"></i> ${project.location}</span>
                    <span class="meta-item"><i class="fas fa-calendar"></i> ${project.year}</span>
                    <span class="meta-item"><i class="fas fa-building"></i> ${project.category}</span>
                </div>
            </div>

            <div class="project-detail-content">
                <section class="project-section">
                    <h3>Project Overview</h3>
                    <p>${project.overview}</p>
                </section>

                <section class="project-section">
                    <h3>Challenges</h3>
                    <ul class="project-list">
                        ${project.challenges.map(challenge => `<li>${challenge}</li>`).join('')}
                    </ul>
                </section>

                <section class="project-section">
                    <h3>Our Solutions</h3>
                    <ul class="project-list">
                        ${project.solutions.map(solution => `<li>${solution}</li>`).join('')}
                    </ul>
                </section>

                <section class="project-section">
                    <h3>Scope of Work</h3>
                    <ul class="project-list">
                        ${project.scope.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </section>

                <section class="project-section">
                    <h3>Results & Outcomes</h3>
                    <ul class="project-list results-list">
                        ${project.results.map(result => `<li>${result}</li>`).join('')}
                    </ul>
                </section>

                <div class="project-actions">
                    <a href="contact.html?service=quote" class="btn btn-primary">
                        <i class="fas fa-clipboard-list"></i>
                        Get Similar Quote
                    </a>
                    <a href="services.html" class="btn btn-secondary">
                        <i class="fas fa-cog"></i>
                        View Our Services
                    </a>
                </div>
            </div>
        `;
        modal.style.display = 'block';
    }
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('project-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Statistics counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const increment = target / 100;
        let current = 0;
        const suffix = counter.textContent.replace(/[0-9]/g, '');

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target + suffix;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current) + suffix;
            }
        }, 20);
    });
}

// Trigger counter animation when stats section comes into view
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.portfolio-stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}