/**
* Template Name: MyResume
* Template URL: https://bootstrapmade.com/free-html-bootstrap-template-my-resume/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);


    /**
   * Portfolio
   */

  const portfolioData = [
  {
    id: "space-travel",
    title: "Space Travel",
    category: "Endless Runner",
    image: "assets/img/masonry-portfolio/Project-2.jpg",
    description: "Mobile space shooter where navigation and growth mechanics determine survival.",
    challenge: "In an infinite space shooter for mobile devices, the main technical challenge is managing the constant instantiation and destruction of objects (bullets, enemies, meteorites) without causing CPU spikes or activating the Garbage Collector, which would cause stuttering in the gaming experience. In addition, a movement system was required that felt fluid under different hardware configurations.",
    solution: "I implemented a highly optimized Object Pooling system that recycles every entity on screen, completely eliminating the memory load caused by runtime instantiation. For movement and physics logic, I used a Delta-Time Scaling approach and simplified vector calculations, ensuring that the speed of the ship and projectiles was consistent regardless of frames per second (FPS). In addition, I integrated a Velocity Tracking system to manage collisions predictively, improving gameplay accuracy on touch screens.",
    github: "https://github.com/Jisas/SpaceTravel",
    detailsLink: "space-travel-details.html"
  },
  {
    id: "earth-pulse",
    title: "Earth Pulse",
    category: "Combat-based RPG / Music",
    image: "assets/img/masonry-portfolio/Project-1.jpg",
    description: "A combat-based RPG in which the game mechanics are governed by the rhythm of music.",
    challenge: "In a music-reactive simulation, the biggest challenge is not only frequency detection, but how to efficiently synchronize multiple disparate systems (VFX, AI behavior, and UI) without creating highly coupled ‘spaghetti’ code. The challenge was to enable any object in the game to react to different frequency ranges in a dynamic and configurable way, while maintaining performance at 60 FPS.",
    solution: "I designed a Centralized Event Architecture supported by a Modular Editor System based on the Strategy Pattern. Instead of rigid scripts, I implemented a system where reaction behaviors (reacting to bass, midrange, or pulse) are interchangeable ‘Strategies’. In addition, I developed custom tools for the Inspector (IndividualActionsCreatorWindow and Custom Attributes) that allow designers to map audio data to game events in real time without touching a single line of code, completely decoupling the engine logic from the data configuration.",
    github: "https://github.com/Jisas/EarthPulse",
    detailsLink: "earth-pulse-details.html"
  },
  {
    id: "natuverse",
    title: "Natuverse",
    category: "City Builder / Crypto",
    image: "assets/img/masonry-portfolio/Project-3.jpg",
    description: "A crypto-based resource management game where players build and monetize land.",
    challenge: "In a construction simulator with blockchain integration, the main challenge is to ensure the integrity of city data and the synchronization of resource transactions. A system was needed that would allow complex construction and inventory management operations to be carried out securely, avoiding inconsistent states if an operation failed or had to be reversed.",
    solution: "I implemented an architecture based on the Command Pattern to centralize all user actions (build, collect, transact). By encapsulating each action in a ‘Command’ object, I achieved a Command History system that allows tracking every change in the city's status and facilitates the implementation of ‘Undo’ functions. In addition, I used an event-driven decoupled ViewController, which allows the user interface to be dynamically updated according to the backend status without creating circular dependencies.",
    github: "https://drive.google.com/file/d/19fHvah_I_pt9cKGhsiUboxHXkCyS33p7/view?usp=drive_link",
    detailsLink: "natuverse-details.html"
  },
  {
    id: "survive-war",
    title: "Survive War",
    category: "Tactical Shooter",
    image: "assets/img/masonry-portfolio/Project-5.jpg",
    description: "A tactical shooter featuring advanced weapon mechanics and equipment systems.",
    challenge: "In an immersive tactical shooter, the biggest technical challenge is balancing high visual fidelity with hardware performance. Rendering dense environments (such as grass fields) traditionally saturates the CPU with thousands of draw calls, destroying the frame rate. At the same time, weapon handling required a system that felt realistic and responsive, something that traditional static animations could not provide without creating unmanageable state machines (FSM).",
    solution: "I used a Compute Shader-based rendering system (GPU Instancing) for foliage, transferring all geometric generation and culling calculations directly to the graphics card. I complemented this with native tools in the Editor (ComputeGrassEditor) to enable interactive level design. In parallel, I solved the gunplay challenge by implementing a Semi-Procedural Animation System powered by Inverse Kinematics (IK). This allowed the recoil, sway, and reloading of weapons to be generated mathematically at runtime, achieving decoupled code and smooth performance.",
    github: "https://github.com/Jisas/SurviveWar",
    detailsLink: "survive-war-details.html"
  },
  {
    id: "lunar-lander",
    title: "Lunar Lander",
    category: "Physics Simulation",
    image: "assets/img/masonry-portfolio/Project-6.jpg",
    description: "Physics-driven simulation focused on precise landing maneuvers and fuel management.",
    challenge: "The challenge in this landing simulator is not only movement, but also creating a constant feeling of 'weight' and 'danger'. This required precise control of gravity and thrust, along with a dynamic audio system that reacted in real time to the power applied by the player, preventing the sounds from feeling like simple repetitive loops.",
    solution: "I implemented a physics model based on constant forces and customized gravitational acceleration, allowing for a technical and demanding control response. The key piece was the integration of FMOD, where I designed a dynamic audio event system: the engine sound is not a fixed clip, but an event whose pitch and volume parameters are directly linked to the magnitude of thrust in the code. This creates a layer of sensory feedback that helps the player gauge power without having to look at the interface.",
    github: "https://github.com/Jisas/Lunar-Lander",
    detailsLink: "lunar-lander-details.html"
  },
  {
    id: "aiv-metroid",
    title: "AIV Metroid",
    category: "2D / Metroidvania",
    image: "assets/img/masonry-portfolio/Project-7.jpg",
    description: "A technical recreation of Metroid-style mechanics focusing on modular systems and AI integration.",
    challenge: "In a Metroidvania, complexity lies in the interconnection of systems: player progress depends on new abilities that alter movement, combat, and exploration. The technical challenge was to create an architecture where enemies, the player, and the environment could communicate efficiently without creating a ‘spaghetti code’ of dependencies, and where enemy AI was flexible enough to adapt to different behaviors (patrolling, chasing, attacking) in a modular way.",
    solution: "I developed a decoupled Finite State Machine (FSM) where actions and conditions are independent objects that can be combined to create complex AI behaviors without touching the core of the system. For communication between systems (such as triggering camera events when taking damage or updating the HUD when gaining an ability), I implemented a Global Event Manager based on the Observer pattern. In addition, I designed a dynamic camera system (CameraShakeNoise) and a progressive ability controller that allows for smooth gameplay expansion free of state bugs.",
    github: "https://drive.google.com/file/d/1gc5YtqH8j4Q4xAla6wXCR5yjbdE_ylvw/view?usp=drive_link",
    detailsLink: "aiv-metroid-details.html"
  },
  {
    id: "rpg-entity-framework",
    title: "RPG Entity Framework",
    category: "Unity Tooling",
    image: "assets/img/projects/rpg-entity-framework/image-7.jpg", 
    description: "A data-driven Unity Package Manager tool for multi-layered RPG character construction and ability management.",
    challenge: "Building a robust system for multi-layered character stats, abilities, and status inhibitors required an architecture that avoided hardcoded dependencies. The main challenge was designing a fully modular tag and status system ready for the Unity Asset Store, ensuring designers could create complex entities visually.",
    solution: "I leveraged ScriptableObjects and hierarchical tags to create a completely data-driven flow. Instead of traditional IMGUI, I built custom, scalable editor windows using UI Toolkit, providing a modern experience for configuring abilities and status inhibitors without writing code.",
    github: "https://github.com/Jisas/RPG-Entity-Framework",
    detailsLink: "rpg-entity-framework-details.html"
  },
  {
    id: "ultimate-framework",
    title: "Ultimate Controller",
    category: "Unity Tooling",
    image: "assets/img/masonry-portfolio/Project-4.jpg",
    description: "A comprehensive developer toolkit designed to accelerate Unity prototyping and workflow for character controllers.",
    challenge: "Developing a scalable ‘Souls’-style character controller requires managing a high degree of complexity in concurrent states (locomotion, combat, animations, and inverse kinematics) without falling into rigid dependencies or massive conditional blocks in the update cycle. The main architectural challenge was to build a base system that completely separated the movement logic from the combat actions, while at the same time providing an intuitive visual interface so that game designers could configure these complex interactions without having to manipulate the source code.",
    solution: "I designed an event-driven framework that uses an Asynchronous Priority Queue for the action system, achieving total decoupling between the movement modules (BaseLocomotionComponent) and offensive states. To enhance this, I developed a proprietary Tag System—inspired by Unreal Engine's Data Tables—integrated through custom editor windows (ActionsManagerWindow, LocomotionMapsManagerWindow). This allows designers to assign dynamic IK weights and animation priorities visually, while at runtime the system resolves state validations in O(1) complexity using bitmasking to ensure optimal performance.",
    github: "https://github.com/Jisas/RPGEntityFramework-Documentation/wiki",
    detailsLink: "ultimate-framework-details.html"
  },
];

// Hacer la función accesible globalmente
window.updateProjectDetail = function(id) {
  const proj = portfolioData.find(p => p.id === id);
  const container = document.getElementById('project-detail');
  if (!container || !proj) return;

  // Actualizar estilo de pestañas
  document.querySelectorAll('.btn-project-tab').forEach(btn => {
    btn.style.background = 'transparent';
    btn.style.borderLeft = '0px solid var(--accent-color)';
  });
  
  const activeBtn = document.getElementById(`btn-${id}`);
  if (activeBtn) {
    activeBtn.style.background = 'rgba(180, 86, 86, 0.1)';
    activeBtn.style.borderLeft = '4px solid var(--accent-color)';
  }

  // Inyectar contenido
  container.innerHTML = `
    <div class="row fade-in">
        <div class="col-12 mb-3">
            <img src="${proj.image}" class="img-fluid rounded shadow-sm w-100" style="max-height: 300px; object-fit: cover; border: 1px solid rgba(255,255,255,0.1);">
        </div>
        <div class="col-12">
            <div class="d-flex justify-content-between align-items-center mb-2">
                <h3 class="mb-0 text-white">${proj.title}</h3>
                <span class="badge" style="background: var(--accent-color);">${proj.category}</span>
            </div>
            <p class="text-secondary small mb-4">${proj.description}</p>
            
            <div class="mb-3 p-3 rounded" style="background: rgba(0,0,0,0.2);">
                <h6 style="color: var(--accent-color); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px;">The Challenge</h6>
                <p class="mb-0" style="font-size: 0.95rem;">${proj.challenge}</p>
            </div>

            <div class="mb-4 p-3 rounded" style="background: rgba(0,0,0,0.2);">
                <h6 style="color: var(--accent-color); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px;">The Solution</h6>
                <p class="mb-0" style="font-size: 0.95rem;">${proj.solution}</p>
            </div>

            <div class="d-flex gap-2">
                <a href="${proj.github}" target="_blank" class="btn btn-sm px-4" style="background: var(--accent-color); color: white;">
                    <i class="bi bi-github me-1"></i> GitHub / Download
                </a>
                <a href="${proj.detailsLink}" class="btn btn-sm px-4" style="background: transparent; color: var(--accent-color); border: 1px solid var(--accent-color);">
                    Full Case Study
                </a>
            </div>
        </div>
    </div>`;
};

function renderPortfolio() {
  const tabsContainer = document.getElementById('project-tabs');
  if (!tabsContainer) return;

  tabsContainer.innerHTML = portfolioData.map(proj => `
    <button onclick="window.updateProjectDetail('${proj.id}')" 
            id="btn-${proj.id}"
            class="btn-project-tab text-start p-3 rounded transition-all border-0" 
            style="background: transparent; color: var(--default-color); font-weight: 500;">
        ${proj.title}
        <span class="d-block text-uppercase" style="font-size: 0.7rem; color: var(--accent-color);">${proj.category}</span>
    </button>
  `).join('');

  window.updateProjectDetail(portfolioData[0].id);
}

// Asegurarse de que corra cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderPortfolio);
} else {
    renderPortfolio();
}

})();