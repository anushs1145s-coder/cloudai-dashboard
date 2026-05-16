/* =========================================
   CLOUDAI DASHBOARD JAVASCRIPT
========================================= */

/* =========================================
   SECTION SWITCHING
========================================= */

function showSection(sectionId, element){

    // HIDE ALL SECTIONS

    const sections = document.querySelectorAll('.dashboard-section');

    sections.forEach(section => {

        section.style.display = 'none';

        section.classList.remove('active-section');

    });

    // SHOW SELECTED SECTION

    const selectedSection = document.getElementById(sectionId);

    if(selectedSection){

        selectedSection.style.display = 'block';

        selectedSection.classList.add('active-section');

    }

    // REMOVE ACTIVE SIDEBAR CLASS

    const sidebarLinks = document.querySelectorAll('.sidebar-links li');

    sidebarLinks.forEach(link => {

        link.classList.remove('active');

    });

    // ADD ACTIVE CLASS

    if(element){

        element.classList.add('active');

    }

    // SMOOTH SCROLL TOP

    window.scrollTo({
        top:0,
        behavior:'smooth'
    });

}

/* =========================================
   DEFAULT PAGE LOAD
========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // HIDE ALL SECTIONS

    const sections = document.querySelectorAll('.dashboard-section');

    sections.forEach(section => {

        section.style.display = 'none';

    });

    // SHOW OVERVIEW

    const overviewSection = document.getElementById('overview');

    if(overviewSection){

        overviewSection.style.display = 'block';

        overviewSection.classList.add('active-section');

    }

    // SET FIRST SIDEBAR ACTIVE

    const firstLink = document.querySelector('.sidebar-links li');

    if(firstLink){

        firstLink.classList.add('active');

    }

    // START LIVE COUNTERS

    startLiveCounters();

    // START REALTIME UPDATES

    startRealtimeUpdates();

});

/* =========================================
   LIVE COUNTERS ANIMATION
========================================= */

function animateValue(element, start, end, duration, prefix = '', suffix = '') {

    let startTimestamp = null;

    const step = (timestamp) => {

        if (!startTimestamp) startTimestamp = timestamp;

        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        const value = Math.floor(progress * (end - start) + start);

        element.innerHTML = `${prefix}${value}${suffix}`;

        if (progress < 1) {

            window.requestAnimationFrame(step);

        }

    };

    window.requestAnimationFrame(step);

}

function startLiveCounters(){

    const cards = document.querySelectorAll('.dashboard-card h2');

    if(cards.length >= 4){

        animateValue(cards[0], 0, 24560, 2000, '$');

        animateValue(cards[1], 0, 8430, 2000, '$');

        animateValue(cards[2], 0, 87, 2000, '', '%');

        animateValue(cards[3], 0, 142, 2000);

    }

}

/* =========================================
   REALTIME STATUS UPDATE
========================================= */

function startRealtimeUpdates(){

    const statuses = [

        'AI detected idle resources',

        'Cloud optimization running',

        'Monitoring infrastructure',

        'Scanning cloud activity',

        'Generating recommendations'

    ];

    const statusPill = document.querySelector('.status-pill');

    let index = 0;

    if(statusPill){

        setInterval(() => {

            index++;

            if(index >= statuses.length){

                index = 0;

            }

            statusPill.innerHTML = `● ${statuses[index]}`;

        }, 3000);

    }

}

/* =========================================
   COST CHART
========================================= */

const dashboardCostChart =
document.getElementById('dashboardCostChart');

if(dashboardCostChart){

new Chart(dashboardCostChart, {

    type:'line',

    data:{

        labels:[
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul'
        ],

        datasets:[{

            label:'Cloud Spending',

            data:[
                12000,
                18000,
                15000,
                22000,
                19000,
                24560,
                21000
            ],

            borderColor:'#5eead4',

            backgroundColor:'rgba(94,234,212,0.12)',

            fill:true,

            tension:0.4,

            borderWidth:3,

            pointBackgroundColor:'#5eead4',

            pointBorderColor:'#ffffff',

            pointRadius:5,

            pointHoverRadius:7

        }]
    },

    options:{

        responsive:true,

        maintainAspectRatio:false,

        interaction:{
            intersect:false,
            mode:'index'
        },

        plugins:{

            legend:{
                labels:{
                    color:'white'
                }
            }

        },

        scales:{

            x:{

                ticks:{
                    color:'#cbd5e1'
                },

                grid:{
                    color:'rgba(255,255,255,0.05)'
                }

            },

            y:{

                ticks:{
                    color:'#cbd5e1'
                },

                grid:{
                    color:'rgba(255,255,255,0.05)'
                }

            }

        }

    }

});

}

/* =========================================
   RESOURCE USAGE CHART
========================================= */

const dashboardUsageChart =
document.getElementById('dashboardUsageChart');

if(dashboardUsageChart){

new Chart(dashboardUsageChart, {

    type:'doughnut',

    data:{

        labels:[
            'Compute',
            'Storage',
            'Networking',
            'Security'
        ],

        datasets:[{

            data:[
                40,
                25,
                20,
                15
            ],

            backgroundColor:[

                '#5eead4',
                '#8b5cf6',
                '#38bdf8',
                '#2563eb'

            ],

            borderWidth:0,

            hoverOffset:12

        }]
    },

    options:{

        responsive:true,

        maintainAspectRatio:false,

        cutout:'70%',

        plugins:{

            legend:{

                labels:{
                    color:'white'
                }

            }

        }

    }

});

}

/* =========================================
   FLOATING CARD ANIMATION
========================================= */

const dashboardCards =
document.querySelectorAll('.dashboard-card');

dashboardCards.forEach((card, index) => {

    card.style.animation =
    `floatCard 3s ease-in-out ${index * 0.2}s infinite`;

});

/* =========================================
   SCROLL REVEAL EFFECT
========================================= */

const revealElements =
document.querySelectorAll(
'.dashboard-card, .dashboard-chart-card, .insight-card, .provider-card'
);

function revealOnScroll(){

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop =
        element.getBoundingClientRect().top;

        if(elementTop < windowHeight - 80){

            element.classList.add('show-reveal');

        }

    });

}

window.addEventListener('scroll', revealOnScroll);

revealOnScroll();

/* =========================================
   AI REPORT BUTTON EFFECT
========================================= */

const reportButton =
document.querySelector('.nav-btn');

if(reportButton){

reportButton.addEventListener('click', () => {

    reportButton.innerHTML =
    'Generating Report...';

    setTimeout(() => {

        reportButton.innerHTML =
        'AI Report Ready ✓';

    }, 2000);

});

}

/* =========================================
   LIVE CLOCK
========================================= */

const headerBar =
document.querySelector('.dashboard-header-bar');

if(headerBar){

    const liveClock = document.createElement('div');

    liveClock.classList.add('live-clock');

    liveClock.style.color = '#5eead4';

    liveClock.style.fontWeight = '600';

    liveClock.style.marginTop = '10px';

    headerBar.appendChild(liveClock);

    function updateClock(){

        const now = new Date();

        liveClock.innerHTML =
        now.toLocaleTimeString();

    }

    setInterval(updateClock, 1000);

    updateClock();

}

/* =========================================
   KEYFRAME STYLE INJECTION
========================================= */

const style = document.createElement('style');

style.innerHTML = `

@keyframes floatCard{

    0%{
        transform:translateY(0px);
    }

    50%{
        transform:translateY(-6px);
    }

    100%{
        transform:translateY(0px);
    }

}

.show-reveal{

    animation:fadeReveal 1s ease forwards;

}

@keyframes fadeReveal{

    from{
        opacity:0;
        transform:translateY(30px);
    }

    to{
        opacity:1;
        transform:translateY(0);
    }

}

`;

document.head.appendChild(style);