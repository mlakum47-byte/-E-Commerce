/* ==========================================================================
   AURUM — Luxury Editorial E-Commerce Store
   script.js (Unified E-Commerce Core & Advanced Interactions)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Register GSAP ScrollTrigger if available */
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ------------------------------------------------------------------------
     1. MOCK DATABASE (For Trending Products, New Arrivals & Quick View Modal)
     ------------------------------------------------------------------------ */
  const PRODUCTS_DATA = {
    1: {
      name: "Oversized Hoodie",
      category: "Outerwear",
      priceCurrent: "$185.00",
      priceOld: "$245.00",
      description: "An architectural expression of premium comfort. Cut from ultra-dense organic cotton loopback, featuring drop shoulders, a double-lined structural hood, and clean hidden seam-pockets. Crafted in Italy.",
      images: [
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop"
      ]
    },
    2: {
      name: "Premium Denim Jacket",
      category: "Outerwear",
      priceCurrent: "$320.00",
      priceOld: "$410.00",
      description: "A tailored take on heritage workwear. Constructed from dry Japanese selvedge denim, featuring raw brass hardware, clean welt pockets, and a signature boxy, slightly cropped silhouette.",
      images: [
        "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?q=80&w=600&auto=format&fit=crop"
      ]
    },
    3: {
      name: "Classic White Shirt",
      category: "Tops",
      priceCurrent: "$140.00",
      priceOld: "$195.00",
      description: "The absolute wardrobe foundational piece. Cut from Italian 120s double-ply cotton poplin, this shirt features a crisp editorial semi-spread collar, mother-of-pearl buttons, and structured single-button cuffs.",
      images: [
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop"
      ]
    },
    4: {
      name: "Luxury Sneakers",
      category: "Footwear",
      priceCurrent: "$280.00",
      priceOld: "$390.00",
      description: "Low-profile sneakers that sit at the intersection of sportswear and tailoring. Handcrafted from top-grain calfskin leather, featuring a vulcanized rubber sole, cushioned leather footbed, and wax-coated cotton laces.",
      images: [
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop"
      ]
    },
    5: {
      name: "Leather Boots",
      category: "Footwear",
      priceCurrent: "$420.00",
      priceOld: "$550.00",
      description: "A luxury statement in structured footwear. Hand-burnished full-grain leather boots featuring side elastic panels, a rugged lightweight Vibram outsole, and a premium double-stitch Goodyear welt construction.",
      images: [
        "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1638247025967-b4e38f6893b4?q=80&w=600&auto=format&fit=crop"
      ]
    },
    6: {
      name: "Cargo Pants",
      category: "Pants",
      priceCurrent: "$165.00",
      priceOld: "$220.00",
      description: "High-end utility engineered for movement. Woven from durable cotton-nylon ripstop fabric, featuring anatomical knee pleating, subtle flush cargo pockets, and adjustable tab closures at the ankles.",
      images: [
        "https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop"
      ]
    },
    7: {
      name: "Designer Sunglasses",
      category: "Accessories",
      priceCurrent: "$290.00",
      priceOld: "$380.00",
      description: "Architectural eyewear crafted from thick cured Japanese acetate. Detailed with clean bevel cut edges, gold-tone internal wire cores, and category 3 scratch-resistant CR-39 lenses.",
      images: [
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop"
      ]
    },
    8: {
      name: "Minimal Backpack",
      category: "Bags",
      priceCurrent: "$240.00",
      priceOld: "$320.00",
      description: "A waterproof luxury backpack designed with clean, architectural lines. Features raw leather top straps, a dedicated cushioned laptop vault, and covered waterproof zippers.",
      images: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=600&auto=format&fit=crop"
      ]
    },
    9: {
      name: "Premium Leather Jacket",
      category: "Outerwear",
      priceCurrent: "$490.00",
      priceOld: "$650.00",
      description: "An iconic luxury centerpiece. Handcrafted from top-grade drum-dyed lambskin leather, this jacket features raw metal zippers, minimal tailored lapels, and a soft, insulated silk lining.",
      images: [
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?q=80&w=600&auto=format&fit=crop"
      ]
    },
    10: {
      name: "Designer Handbag",
      category: "Bags",
      priceCurrent: "$850.00",
      priceOld: "$1,150.00",
      description: "The height of leather craftsmanship. Sculpted from premium box calf leather, detailed with structural top handles, a removable shoulder strap, and raw brass hardware closures.",
      images: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop"
      ]
    },
    11: {
      name: "Classic Watch",
      category: "Accessories",
      priceCurrent: "$350.00",
      priceOld: "$480.00",
      description: "A signature statement in precision timepiece construction. Woven from 316L stainless steel, featuring a sapphire crystal dome, dark matte sandblasted dial, and premium Swiss automatic movement.",
      images: [
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=600&auto=format&fit=crop"
      ]
    },
    12: {
      name: "The Wool Cashmere Coat",
      category: "Outerwear",
      priceCurrent: "$1,240.00",
      priceOld: "$1,580.00",
      description: "Architectural elegance meets absolute warmth. An editorial silhouette handcrafted in Italy from pure virgin wool and premium cashmere blends.",
      images: [
        "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop"
      ]
    },
    13: {
      name: "Leather Tote Bag",
      category: "Bags",
      priceCurrent: "$380.00",
      priceOld: "$490.00",
      description: "A statement in clean geometric aesthetics. Cut from drum-dyed full grain box calf leather, this classic tote features structured top handles and a raw linen-lined interior.",
      images: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop"
      ]
    },
    14: {
      name: "Minimalist Loafers",
      category: "Footwear",
      priceCurrent: "$295.00",
      priceOld: "$390.00",
      description: "Timeless footwear sculpted for ultimate comfort. Features hand-stitched moc-toe seams, raw leather outsoles, and a padded leather footbed.",
      images: [
        "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop"
      ]
    },
    15: {
      name: "Silk Knit Scarf",
      category: "Accessories",
      priceCurrent: "$110.00",
      priceOld: "$160.00",
      description: "An editorial layering accessory. Knitted in Scotland from 100% fine mulberry silk fibers, offering a rich textured look and soft drape.",
      images: [
        "https://images.unsplash.com/photo-1520635360276-79f3dbd809f6?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600&auto=format&fit=crop"
      ]
    },
    16: {
      name: "Tailored Trousers",
      category: "Pants",
      priceCurrent: "$220.00",
      priceOld: "$310.00",
      description: "Modern elegance cut for a clean profile. Featuring a high-rise waist, single front pleats, and blind-stitched trouser hems.",
      images: [
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?q=80&w=600&auto=format&fit=crop"
      ]
    },
    17: {
      name: "Sartorial Hoodie",
      category: "Outerwear",
      priceCurrent: "$285.00",
      priceOld: "$390.00",
      description: "An architectural expression of contemporary luxury. Hand-tailored in Milan from organic heavyweight loopback cotton, featuring structured drop shoulders and clean seam detailing.",
      images: [
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600&auto=format&fit=crop"
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. NAVIGATION BAR INTERACTIONS & UTILITIES
     ------------------------------------------------------------------------ */
  const navbar         = document.getElementById('navbar');
  const logo           = document.getElementById('logo');
  const navLinks       = document.querySelectorAll('.nav-link');
  const navActionIcons = document.querySelectorAll('.nav-actions .icon-btn');
  const cartBtn        = document.getElementById('cartBtn');

  // Entrance Timeline on Load
  const navTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  gsap.set(navbar, { opacity: 0 });
  
  navTl.to(navbar, { opacity: 1, duration: 0.3 })
       .from(navbar, { y: -90, duration: 0.8 }, '-=0.3')
       .from(logo, { opacity: 0, scale: 0.85, duration: 0.6 }, '-=0.5')
       .from(navLinks, {
         opacity: 0,
         y: 14,
         duration: 0.5,
         stagger: 0.06
       }, '-=0.35')
       .from(navActionIcons, {
         opacity: 0,
         y: -10,
         duration: 0.4,
         stagger: 0.05
       }, '-=0.4');

  // Scroll Glass Shrink Effect
  const SCROLL_THRESHOLD = 40;
  let lastNavState = false;

  function handleNavScroll() {
    const shouldBeScrolled = window.scrollY > SCROLL_THRESHOLD;
    if (shouldBeScrolled !== lastNavState) {
      navbar.classList.toggle('is-scrolled', shouldBeScrolled);
      lastNavState = shouldBeScrolled;
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Mega Menu (Collections dropdown)
  const collectionsItem = document.getElementById('collectionsItem');
  let megaCloseTimer = null;

  function openMega() {
    clearTimeout(megaCloseTimer);
    collectionsItem.classList.add('is-open');
  }
  function closeMegaDelayed() {
    megaCloseTimer = setTimeout(() => collectionsItem.classList.remove('is-open'), 150);
  }

  collectionsItem.addEventListener('mouseenter', openMega);
  collectionsItem.addEventListener('mouseleave', closeMegaDelayed);

  document.getElementById('collectionsTrigger').addEventListener('click', (e) => {
    e.preventDefault();
    collectionsItem.classList.toggle('is-open');
  });

  // Search Overlay
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose    = document.getElementById('searchClose');
  const searchInput    = document.getElementById('searchInput');

  function openSearch() {
    searchOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 350);
  }
  function closeSearch() {
    searchOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.getElementById('searchBtn').addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);
  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSearch();
  });

  // Wishlist Icon scale bounce (navbar link)
  const wishlistBtn = document.getElementById('wishlistBtn');
  wishlistBtn.addEventListener('click', () => {
    wishlistBtn.classList.toggle('is-active');
    const heart = wishlistBtn.querySelector('.heart-path');
    gsap.fromTo(heart,
      { scale: 1 },
      {
        scale: 1.25,
        duration: 0.18,
        yoyo: true,
        repeat: 1,
        transformOrigin: 'center',
        ease: 'power2.out'
      }
    );
  });

  // Profile Button glass ripple pulse
  const profileBtn = document.getElementById('profileBtn');
  profileBtn.addEventListener('click', () => {
    const ripple = document.createElement('span');
    ripple.className = 'ripple-pulse';
    ripple.style.cssText = `
      position:absolute; inset:0; border-radius:50%;
      border:1px solid rgba(255,255,255,0.6); pointer-events:none;
    `;
    profileBtn.appendChild(ripple);
    gsap.fromTo(ripple,
      { scale: 0.6, opacity: 0.9 },
      {
        scale: 1.8,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        onComplete: () => ripple.remove()
      }
    );
  });

  // Theme Toggle (Light / Dark)
  const themeToggle = document.getElementById('themeToggle');
  let isDark = true;

  themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    document.documentElement.classList.toggle('theme-light', !isDark);
    gsap.to(themeToggle.querySelector('.theme-icon'), {
      rotation: '+=180',
      duration: 0.5,
      ease: 'power3.inOut'
    });
  });

  // Mobile Menu Stagger Reveal
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  function openMobileMenu() {
    hamburger.classList.add('is-open');
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    gsap.fromTo(mobileLinks,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: 0.15 }
    );
  }
  function closeMobileMenu() {
    hamburger.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.contains('is-open');
    isOpen ? closeMobileMenu() : openMobileMenu();
  });

  mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));


  /* ------------------------------------------------------------------------
     3. THREE.JS PARTICLE FIELD (Landing Atmosphere)
     ------------------------------------------------------------------------ */
  function initThreeParticles() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas || typeof THREE === "undefined") return null;

    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1025;
    
    // Adaptive DPR Cap: Prevents high-res mobile screens from overheating mobile GPUs
    const maxDPR = isMobile ? 1.5 : (isTablet ? 1.75 : 2);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isMobile });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDPR));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 12;

    // Adaptive Particle Density scaling per device profile
    const COUNT = isMobile ? 250 : (isTablet ? 500 : 900);
    const positions = new Float32Array(COUNT * 3);
    const speeds = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
      speeds[i] = 0.15 + Math.random() * 0.35;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const spriteTexture = (() => {
      const size = 64;
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const ctx = c.getContext("2d");
      const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      gradient.addColorStop(0, "rgba(255,255,255,0.9)");
      gradient.addColorStop(0.4, "rgba(255,255,255,0.35)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      return new THREE.CanvasTexture(c);
    })();

    const material = new THREE.PointsMaterial({
      size: 0.09,
      map: spriteTexture,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let mouseX = 0, mouseY = 0, targetRotX = 0, targetRotY = 0;

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener("resize", onResize);

    function onPointerMove(e) {
      const x = ("touches" in e ? e.touches[0].clientX : e.clientX) / window.innerWidth;
      const y = ("touches" in e ? e.touches[0].clientY : e.clientY) / window.innerHeight;
      mouseX = x - 0.5;
      mouseY = y - 0.5;
    }
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("touchmove", onPointerMove, { passive: true });

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const posAttr = geometry.attributes.position;
      for (let i = 0; i < COUNT; i++) {
        const idx = i * 3 + 1;
        posAttr.array[idx] += Math.sin(t * speeds[i] + i) * 0.0006;
      }
      posAttr.needsUpdate = true;

      targetRotX += (mouseY * 0.25 - targetRotX) * 0.03;
      targetRotY += (mouseX * 0.25 - targetRotY) * 0.03;
      points.rotation.x = targetRotX;
      points.rotation.y = targetRotY;
      points.rotation.z = t * 0.01;

      renderer.render(scene, camera);
    }

    if (!prefersReducedMotion) animate();
    else renderer.render(scene, camera);

    return { canvas };
  }
  const particles = initThreeParticles();


  /* ------------------------------------------------------------------------
     4. HERO INTERACTIONS & PARALLAX
     ------------------------------------------------------------------------ */
  function initHeroGSAP(particleCanvas) {
    if (typeof gsap === "undefined") return;

    // Set starting states
    gsap.set(".headline__line > *", { yPercent: 120, opacity: 0 });
    gsap.set(".comp-image-wrap", { scale: 0.82, opacity: 0, filter: "blur(18px)" });
    gsap.set("#hero .glass-card", { opacity: 0, scale: 0.8, rotate: -6, y: 30 });
    gsap.set("#hero .eyebrow, #hero .subtitle, #hero .cta-row, #hero .hero-meta, #hero .scroll-cue", {
      opacity: 0,
      y: 18,
    });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.25 });

    tl.to(".comp-image-wrap", { filter: "blur(0px)", duration: 1.1, ease: "power2.out" })
      .to("#hero .eyebrow", { opacity: 1, y: 0, duration: 0.6 }, "-=0.8")
      .to(".headline__line > *", {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.14,
        ease: "power4.out",
      }, "-=0.65")
      .to("#hero .subtitle", { opacity: 1, y: 0, duration: 0.8 }, "-=0.55")
      .to("#hero .cta-row", { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
      .to("#hero .hero-meta", { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
      .to(".comp-image-wrap", { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }, "-=1.1")
      .to("#hero .glass-card", {
        opacity: 1,
        scale: 1,
        rotate: 0,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "back.out(1.6)",
      }, "-=0.7")
      .to(particleCanvas, { opacity: 1, duration: 1.4, ease: "power2.out" }, "-=0.9")
      .to("#hero .scroll-cue", { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
      .add(startFloating, "-=0.2");

    function startFloating() {
      if (prefersReducedMotion) return;

      gsap.to(".comp-image-wrap", {
        y: "+=14",
        duration: 4.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      document.querySelectorAll("#hero .glass-card").forEach((card, i) => {
        gsap.to(card, {
          y: `+=${10 + i * 3}`,
          duration: 3.4 + i * 0.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: i * 0.3,
        });
      });
    }
  }
  initHeroGSAP(particles ? particles.canvas : document.getElementById("particle-canvas"));

  // Mouse Parallax on Hero Composition
  function initHeroParallax() {
    const composition = document.getElementById("composition");
    if (!composition || prefersReducedMotion) return;

    const depthEls = Array.from(composition.querySelectorAll("[data-depth]"));
    const blobs = Array.from(document.querySelectorAll(".blob"));

    let mx = 0, my = 0, cx = 0, cy = 0;

    function onMove(e) {
      const rect = composition.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      mx = (clientX - rect.left) / rect.width - 0.5;
      my = (clientY - rect.top) / rect.height - 0.5;
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });

    function tick() {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;

      depthEls.forEach((el) => {
        const depth = parseFloat(el.dataset.depth) || 0.05;
        const moveX = cx * depth * 100;
        const moveY = cy * depth * 100;
        const isTilt = el.hasAttribute("data-tilt");
        const rot = isTilt ? `rotateX(${(-cy * depth * 60).toFixed(2)}deg) rotateY(${(cx * depth * 60).toFixed(2)}deg)` : "";
        el.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) ${rot}`;
      });

      blobs.forEach((blob, i) => {
        const factor = (i + 1) * 6;
        blob.style.marginLeft = `${cx * factor}px`;
        blob.style.marginTop = `${cy * factor}px`;
      });

      requestAnimationFrame(tick);
    }
    tick();
  }
  initHeroParallax();


  /* ------------------------------------------------------------------------
     5. PINNED STACK DECK TRANSITION (hero-dark -> hero-light)
     ------------------------------------------------------------------------ */
  function initDeckTransition() {
    const cards = document.querySelectorAll('.stack-card');
    const counterEl = document.getElementById('deckCounter');
    if (!cards.length || !counterEl) return;

    // Continuous Deck Shuffle Animation (idle)
    cards.forEach((card, index) => {
      gsap.to(card, {
        rotation: `+=${(index % 2 === 0 ? 1 : -1) * 8}`,
        x: `+=${(index % 2 === 0 ? 1 : -1) * 10}`,
        y: `+=${(index % 3 === 0 ? 1 : -1) * 6}`,
        duration: 2 + index * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    // Live Deck Counter Cycle
    let countObj = { val: 31 };
    gsap.to(countObj, {
      val: 100,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'none',
      onUpdate: () => {
        counterEl.textContent = String(Math.floor(countObj.val)).padStart(3, '0');
      }
    });

    if (typeof ScrollTrigger === "undefined") return;

    // Scroll trigger deck explosion
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#heroDark',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        fastScrollEnd: true
      }
    });

    cards.forEach((card, i) => {
      const directions = [
        { x: -400, y: -200, rot: -45 },
        { x: 400, y: -180, rot: 35 },
        { x: -350, y: 250, rot: -25 },
        { x: 380, y: 220, rot: 40 },
        { x: 0, y: -350, rot: 0 }
      ];
      const dir = directions[i % directions.length];

      scrollTl.to(card, {
        x: dir.x,
        y: dir.y,
        rotation: dir.rot,
        opacity: 0,
        scale: 1.4,
        ease: 'power2.inOut'
      }, 0);
    });

    scrollTl.to('#brandTitle', { scale: 1.8, opacity: 0, ease: 'power2.in' }, 0);
    scrollTl.to('#deckCounter', { opacity: 0 }, 0);

    // Reveal light editorial canvas
    scrollTl.from('#heroLight', {
      y: '20%',
      opacity: 0.8,
      ease: 'power2.out'
    }, 0.2);
  }
  initDeckTransition();


  /* ------------------------------------------------------------------------
     6. TRENDING PRODUCTS SHOWCASE
     ------------------------------------------------------------------------ */
  function initTrendingProducts() {
    if (typeof gsap === "undefined" || !document.getElementById("trending-section")) return;

    // Scroll reveal header elements
    gsap.set(".trending-label", { opacity: 0, y: 15 });
    gsap.set(".trending-heading", { opacity: 0, y: 35, filter: "blur(8px)", scale: 1.03 });
    gsap.set(".trending-desc", { opacity: 0, y: 15 });
    gsap.set(".filter-tabs-wrapper", { opacity: 0, y: 20 });

    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".trending-header",
        start: "top 85%",
        once: true,
      }
    });

    headerTl.to(".trending-label", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
            .to(".trending-heading", { opacity: 1, y: 0, filter: "blur(0px)", scale: 1, duration: 1, ease: "power3.out" }, "-=0.35")
            .to(".trending-desc", { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.5")
            .to(".filter-tabs-wrapper", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4");

    // Grid reveal staggered
    const trendingCards = gsap.utils.toArray(".trending-section .product-card");
    if (trendingCards.length) {
      gsap.set(trendingCards, { opacity: 0, y: 80, scale: 0.94, rotateX: -4 });
      
      ScrollTrigger.batch(trendingCards, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 1.2,
            ease: "power3.out",
            stagger: 0.1,
          });
        }
      });
    }

    // 3D Card Mouse Tilt
    const MAX_TILT_DEG = 6;
    trendingCards.forEach(card => {
      let bounds = null;

      card.addEventListener('pointerenter', () => { bounds = card.getBoundingClientRect(); });
      card.addEventListener('pointermove', (e) => {
        if (!bounds || prefersReducedMotion) return;
        const px = (e.clientX - bounds.left) / bounds.width;
        const py = (e.clientY - bounds.top) / bounds.height;
        const rotateY = (px - 0.5) * MAX_TILT_DEG * 2;
        const rotateX = (0.5 - py) * MAX_TILT_DEG * 2;

        gsap.to(card, { rotateX, rotateY, transformPerspective: 800, duration: 0.4, ease: "power2.out" });

        const shine = card.querySelector('.card-shine');
        if (shine) {
          shine.style.background = `linear-gradient(115deg, transparent ${px * 80}%, rgba(255, 255, 255, 0.18) ${(px * 80) + 12}%, rgba(255, 255, 255, 0.05) ${(px * 80) + 16}%, transparent ${(px * 80) + 30}%)`;
        }
      });
      card.addEventListener('pointerleave', () => {
        bounds = null;
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
        const shine = card.querySelector('.card-shine');
        if (shine) shine.style.background = '';
      });
    });

    // Stagger transition delays on hover actions dynamically
    trendingCards.forEach(card => {
      const actionBtns = card.querySelectorAll('.action-btn');
      actionBtns.forEach((btn, idx) => {
        btn.style.transitionDelay = `${idx * 0.06}s`;
      });
    });

    // Wishlist Toggles inside Grid
    document.querySelectorAll('.trending-section .wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('is-active');
        const heart = btn.querySelector('.heart-path');
        gsap.fromTo(heart, { scale: 1 }, { scale: 1.35, duration: 0.16, yoyo: true, repeat: 1, transformOrigin: "center", ease: "power2.out" });
      });
    });

    // Category Tabs positions & indicators
    const tabs = document.querySelectorAll('.filter-tab');
    const indicator = document.getElementById('activeIndicator');

    function positionIndicator(activeTab) {
      if (!indicator || !activeTab) return;
      const parentRect = activeTab.parentElement.getBoundingClientRect();
      const tabRect = activeTab.getBoundingClientRect();
      const leftOffset = tabRect.left - parentRect.left - 6;

      indicator.style.width = `${tabRect.width}px`;
      indicator.style.transform = `translateX(${leftOffset}px)`;
    }

    const activeTab = document.querySelector('.filter-tab.is-active');
    if (activeTab) positionIndicator(activeTab);

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        positionIndicator(tab);

        const filterVal = tab.dataset.filter;
        const cardsToHide = [];
        const cardsToShow = [];

        trendingCards.forEach(card => {
          const categories = card.dataset.category.split(' ');
          if (filterVal === 'all' || categories.includes(filterVal)) {
            cardsToShow.push(card);
          } else {
            cardsToHide.push(card);
          }
        });

        if (cardsToHide.length) {
          gsap.to(cardsToHide, {
            scale: 0.9,
            opacity: 0,
            y: 15,
            duration: 0.4,
            ease: "power2.inOut",
            onComplete: () => cardsToHide.forEach(c => c.style.display = 'none')
          });
        }

        cardsToShow.forEach(c => {
          if (window.getComputedStyle(c).display === 'none') {
            c.style.display = 'flex';
            gsap.set(c, { scale: 0.9, opacity: 0, y: 15 });
          }
        });

        if (cardsToShow.length) {
          gsap.to(cardsToShow, {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            stagger: 0.05,
            delay: cardsToHide.length ? 0.35 : 0
          });
        }
      });
    });

    window.addEventListener('resize', () => {
      const active = document.querySelector('.filter-tab.is-active');
      if (active) positionIndicator(active);
    });
  }
  initTrendingProducts();


  /* ------------------------------------------------------------------------
     7. NEW ARRIVALS HORIZONTAL GALLERY SYSTEM
     ------------------------------------------------------------------------ */
  function initNewArrivals() {
    const banner = document.getElementById("new-arrivals");
    if (!banner || typeof gsap === "undefined") return;

    const track = document.getElementById("arrTrack");
    const trackWrapper = track.parentElement;
    const cards = gsap.utils.toArray(".arr-card");
    const headingLines = banner.querySelectorAll(".arr-heading-line");

    // Starting states
    gsap.set("[data-arr-reveal='label']", { opacity: 0, y: 15 });
    gsap.set(headingLines, { opacity: 0, y: 30, filter: "blur(8px)" });
    gsap.set("[data-arr-reveal='desc']", { opacity: 0, y: 15 });
    gsap.set(cards, { opacity: 0, y: 50, scale: 0.96 });

    // GSAP ScrollTrigger Pinned Horizontal Translation for large screens
    if (window.innerWidth > 960) {
      // 1. One-time entrance reveal timeline as soon as section is scrolled into view (under 75% viewport top)
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: banner,
          start: "top 75%",
          once: true
        }
      });

      entranceTl.to("[data-arr-reveal='label']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
                .to(headingLines, { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.08, duration: 0.7, ease: "power3.out" }, "-=0.35")
                .to("[data-arr-reveal='desc']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.45")
                .to(cards, {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  stagger: 0.06,
                  duration: 0.9,
                  ease: "power3.out"
                }, "-=0.4");

      // 2. Separate Pinned scrub for horizontal track translation (no fade/scrub on opacity)
      gsap.to(track, {
        x: () => -(track.scrollWidth - trackWrapper.clientWidth),
        ease: "none",
        scrollTrigger: {
          trigger: banner,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: () => `+=${track.scrollWidth - trackWrapper.clientWidth + 200}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          fastScrollEnd: true
        }
      });
    } else {
      // Mobile staggered text & card entry
      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".arr-header",
          start: "top 80%",
          once: true
        }
      });
      revealTl.to("[data-arr-reveal='label']", { opacity: 1, y: 0, duration: 0.6 })
              .to(headingLines, { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.1, duration: 0.7 }, "-=0.3")
              .to("[data-arr-reveal='desc']", { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
              .to(cards, { opacity: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.8, ease: "power3.out" }, "-=0.3");
    }

    // Continuous floating animation on cards (idle)
    if (!prefersReducedMotion) {
      cards.forEach((card, index) => {
        gsap.to(card, {
          y: `+=${12 + (index % 3) * 3}`,
          duration: 3 + index * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.15
        });
      });
    }

    // 3D Mouse Tilt & Shine sweep
    const MAX_TILT = 7;
    cards.forEach(card => {
      let bounds = null;
      const shine = card.querySelector(".arr-card-shine");

      card.addEventListener("pointerenter", () => {
        bounds = card.getBoundingClientRect();
      });

      card.addEventListener("pointermove", (e) => {
        if (!bounds || prefersReducedMotion) return;
        const px = (e.clientX - bounds.left) / bounds.width;
        const py = (e.clientY - bounds.top) / bounds.height;
        const rotateY = (px - 0.5) * MAX_TILT * 2;
        const rotateX = (0.5 - py) * MAX_TILT * 2;

        gsap.to(card, {
          rotateX,
          rotateY,
          transformPerspective: 800,
          duration: 0.4,
          ease: "power2.out"
        });

        if (shine) {
          shine.style.background = `linear-gradient(115deg, transparent ${px * 80}%, rgba(255,255,255,0.2) ${(px * 80) + 12}%, rgba(255,255,255,0.05) ${(px * 80) + 16}%, transparent ${(px * 80) + 30}%)`;
        }
      });

      card.addEventListener("pointerleave", () => {
        bounds = null;
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
        if (shine) shine.style.background = "";
      });
    });

    // Wishlist clicks
    document.querySelectorAll(".new-arrivals .wishlist-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        btn.classList.toggle("is-active");
        const heart = btn.querySelector(".heart-path");
        gsap.fromTo(heart, { scale: 1 }, { scale: 1.3, duration: 0.18, repeat: 1, yoyo: true, transformOrigin: "center" });
      });
    });
  }
  initNewArrivals();


  /* ------------------------------------------------------------------------
     8. PREMIUM CATEGORIES SHOWCASE INTERACTION SYSTEMS
     ------------------------------------------------------------------------ */
  function initCategoriesShowcase() {
    if (typeof gsap === "undefined" || !document.getElementById("categories-showcase")) return;

    // GSAP ScrollTrigger header animations (blur-to-sharp fade-in translate-up)
    gsap.set("[data-cat-reveal='label']", { opacity: 0, y: 18, filter: "blur(6px)" });
    gsap.set("[data-cat-reveal='heading']", { opacity: 0, y: 38, filter: "blur(12px)", scale: 1.04 });
    gsap.set("[data-cat-reveal='copy']", { opacity: 0, y: 18, filter: "blur(6px)" });

    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".cat-header",
        start: "top 85%",
        once: true,
      }
    });

    headerTl.to("[data-cat-reveal='label']", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: "power2.out" })
            .to("[data-cat-reveal='heading']", { opacity: 1, y: 0, filter: "blur(0px)", scale: 1, duration: 1.1, ease: "power3.out" }, "-=0.4")
            .to("[data-cat-reveal='copy']", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power2.out" }, "-=0.6");

    // Cards Cinematic Stagger Reveal
    const catCards = gsap.utils.toArray(".categories-showcase .cat-card");
    if (catCards.length) {
      gsap.set(catCards, { opacity: 0, y: 80, scale: 0.9, rotateZ: -1.5 });
      ScrollTrigger.batch(catCards, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateZ: 0,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.12,
          });
        }
      });
    }

    // Scroll parallax image drift (moves slightly slower inside card boundary)
    catCards.forEach((card) => {
      const img = card.querySelector("[data-parallax-img]");
      const speed = parseFloat(card.dataset.speed) || 0.1;
      if (!img) return;

      gsap.to(img, {
        yPercent: speed * 75,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        }
      });
    });

    // 3D Card Mouse Tilt & Shine Reflector
    const MAX_TILT = 7; // degrees
    catCards.forEach((card) => {
      let bounds = null;
      const shine = card.querySelector(".cat-card-shine");

      card.addEventListener("pointerenter", () => {
        bounds = card.getBoundingClientRect();
      });

      card.addEventListener("pointermove", (e) => {
        if (!bounds || prefersReducedMotion) return;
        const px = (e.clientX - bounds.left) / bounds.width;
        const py = (e.clientY - bounds.top) / bounds.height;
        const rotateY = (px - 0.5) * MAX_TILT * 2;
        const rotateX = (0.5 - py) * MAX_TILT * 2;

        gsap.to(card, {
          rotateX,
          rotateY,
          transformPerspective: 900,
          duration: 0.5,
          ease: "power2.out",
        });

        if (shine) {
          shine.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.28), transparent 55%)`;
        }
      });

      card.addEventListener("pointerleave", () => {
        bounds = null;
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
        if (shine) shine.style.background = "";
      });
    });

    // Ambient floating blobs adjustments based on scroll
    const blobs = Array.from(document.querySelectorAll(".cat-blob"));
    window.addEventListener("scroll", () => {
      if (prefersReducedMotion) return;
      const scrolled = window.scrollY;
      blobs.forEach((blob, i) => {
        const factor = (i + 1) * 0.15;
        gsap.to(blob, { y: scrolled * factor, duration: 0.8, ease: "power1.out" });
      });
    }, { passive: true });
  }
  initCategoriesShowcase();


  /* ------------------------------------------------------------------------
     9. CINEMATIC LUXURY CAMPAIGN BANNER INTERACTIONS
     ------------------------------------------------------------------------ */
  function initCampaignBanner() {
    const banner = document.getElementById("campaign-banner");
    if (!banner || typeof gsap === "undefined") return;

    const bgImg = banner.querySelector(".camp-bg-img");
    const floatingElements = banner.querySelectorAll(".camp-float");
    const headingLines = banner.querySelectorAll(".camp-heading-line");
    
    // Set starting states
    gsap.set(bgImg, { scale: 1.05, opacity: 0.9 });
    gsap.set("[data-camp-reveal='label']", { opacity: 0, y: 15 });
    gsap.set(headingLines, { opacity: 0, y: 35, filter: "blur(10px)", scale: 1.03 });
    gsap.set("[data-camp-reveal='desc']", { opacity: 0, y: 15 });
    gsap.set("[data-camp-reveal='buttons']", { opacity: 0, y: 15 });
    gsap.set(floatingElements, { opacity: 0, scale: 0.8 });

    // GSAP ScrollTrigger Entrance timeline
    const entranceTl = gsap.timeline({
      scrollTrigger: {
        trigger: banner,
        start: "top 75%",
        once: true
      }
    });

    entranceTl.to(bgImg, { opacity: 1, duration: 1 })
              .to("[data-camp-reveal='label']", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4")
              .to(headingLines, {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                scale: 1,
                duration: 1.1,
                stagger: 0.16,
                ease: "power3.out"
              }, "-=0.45")
              .to("[data-camp-reveal='desc']", { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.6")
              .to("[data-camp-reveal='buttons']", { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.5")
              .to(floatingElements, {
                opacity: 1,
                scale: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: "back.out(1.4)",
                onComplete: () => {
                  startFloatingLoops();
                }
              }, "-=0.45");

    // Continuous loop floats for decorative badges
    function startFloatingLoops() {
      if (prefersReducedMotion) return;
      floatingElements.forEach((el, index) => {
        gsap.to(el, {
          y: `+=${12 + index * 4}`,
          x: `+=${(index % 2 === 0 ? 1 : -1) * 8}`,
          duration: 3 + index * 0.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: index * 0.2
        });
      });
    }

    // Active Ken Burns Scroll Parallax (continuous slow zooming + exit shifts)
    gsap.to(bgImg, {
      scale: 1.15,
      ease: "none",
      scrollTrigger: {
        trigger: banner,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Exit Transition: fade out slightly, scroll slower than container
    gsap.timeline({
      scrollTrigger: {
        trigger: banner,
        start: "bottom bottom",
        end: "bottom top",
        scrub: true
      }
    })
    .to(banner.querySelector(".camp-content"), { y: -80, opacity: 0.35, ease: "none" }, 0)
    .to(floatingElements, { y: -120, opacity: 0, ease: "none", stagger: 0.05 }, 0);

    // Mouse movement parallax for backgrounds and cards
    let mx = 0, my = 0, cx = 0, cy = 0;
    
    function onMove(e) {
      if (prefersReducedMotion) return;
      const rect = banner.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mx = x;
      my = y;
    }
    
    banner.addEventListener("mousemove", onMove);

    function mouseParallaxTick() {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;

      // Parallax bg shift
      gsap.set(bgImg, { x: cx * 25, y: cy * 25 });

      // Parallax floats shift based on custom depth parameters
      floatingElements.forEach(el => {
        const depth = parseFloat(el.dataset.parallaxDepth) || 0.15;
        gsap.set(el, { x: cx * depth * 150, y: cy * depth * 150 });
      });

      requestAnimationFrame(mouseParallaxTick);
    }
    if (!prefersReducedMotion) mouseParallaxTick();
  }
  initCampaignBanner();


  /* ------------------------------------------------------------------------
     10. SHARED BAG DRAWER & STATE
     ------------------------------------------------------------------------ */
  let cart = [];
  const cartDrawer       = document.getElementById('cartDrawer');
  const cartClose        = document.getElementById('cartClose');
  const drawerScrim      = document.getElementById('drawerScrim');
  const itemsContainer   = document.getElementById('cartDrawerItems');
  const emptyMsg         = document.getElementById('cartEmptyMessage');
  const cartSubtotal     = document.getElementById('cartSubtotal');
  const cartBadge        = document.getElementById('cartBadge');
  const cartDrawerCount  = document.getElementById('cartDrawerCount');

  let isCartAnimating = false;

  function openCart() {
    cartDrawer.classList.add('is-open');
    drawerScrim.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    cartDrawer.classList.remove('is-open');
    drawerScrim.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  drawerScrim.addEventListener('click', closeCart);

  // Update Cart UI
  function updateCartUI() {
    itemsContainer.innerHTML = '';

    if (cart.length === 0) {
      itemsContainer.appendChild(emptyMsg);
      emptyMsg.style.display = 'block';
      cartSubtotal.textContent = '$0';
      cartBadge.textContent = '0';
      cartDrawerCount.textContent = '(0)';
    } else {
      emptyMsg.style.display = 'none';
      let total = 0;
      cart.forEach(item => {
        total += item.price;
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
          <div class="cart-item__img">
            <img src="${item.imgSrc}" alt="${item.title}">
          </div>
          <div class="cart-item__info">
            <span class="cart-item__name">${item.title}</span>
            <span class="cart-item__price">$${item.price}</span>
          </div>
          <button class="cart-item__remove" data-id="${item.id}">Remove</button>
        `;
        itemsContainer.appendChild(itemEl);
      });
      cartSubtotal.textContent = `$${total.toLocaleString()}`;
      cartBadge.textContent = cart.length;
      cartDrawerCount.textContent = `(${cart.length})`;
    }

    // Remove buttons bindings
    document.querySelectorAll('.cart-item__remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
      });
    });
  }

  // Unified fly flight handler
  function triggerAddToCart(card, btn, e) {
    if (isCartAnimating) return;
    isCartAnimating = true;

    // Button micro compress
    btn.classList.add('is-compressing');
    const label = btn.querySelector('.btn-label');
    const arrow = btn.querySelector('.btn-arrow');
    const ripple = btn.querySelector('.btn-ripple');

    if (ripple) {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.5;
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      gsap.fromTo(ripple, { scale: 0, opacity: 0.4 }, { scale: 1, opacity: 0, duration: 0.5 });
    }

    setTimeout(() => {
      btn.classList.remove('is-compressing');
      btn.classList.add('is-success');
      gsap.to(label, { y: -10, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: () => {
        label.textContent = "Added ✓";
        gsap.fromTo(label, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power2.out" });
      }});
      gsap.to(arrow, { x: 12, opacity: 0, duration: 0.25, ease: "power2.in" });
    }, 200);

    setTimeout(() => {
      btn.classList.remove('is-success');
      gsap.to(label, { y: 10, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: () => {
        label.textContent = "Add to bag";
        gsap.fromTo(label, { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power2.out" });
      }});
      gsap.fromTo(arrow, { x: -12, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "power2.out" });
    }, 2000);

    // Image flight coordinates (5-Layer Stagger Flight from card.html)
    const primaryImg = card.querySelector('.primary-img, .arr-img-primary, .bs-feat-img-primary, .bs-card-img-primary, .fps-prod-img.is-active');
    if (!primaryImg) return;

    // Grab all existing gallery images inside card, or create 5 flight layer images
    let galleryImages = Array.from(card.querySelectorAll('.gallery-img, .primary-img'));
    if (galleryImages.length === 0) galleryImages = [primaryImg];

    const container = primaryImg.parentNode;
    while (galleryImages.length < 5) {
      const clone = primaryImg.cloneNode(true);
      clone.classList.add('temp-flight-clone');
      clone.style.position = 'absolute';
      clone.style.top = '0';
      clone.style.left = '0';
      clone.style.width = '100%';
      clone.style.height = '100%';
      clone.style.pointerEvents = 'none';
      container.appendChild(clone);
      galleryImages.push(clone);
    }

    const cartCoords = cartBtn.getBoundingClientRect();
    const cardCoords = card.getBoundingClientRect();
    const isTopRow = cardCoords.top < window.innerHeight / 2;
    const { y, right, left, height } = primaryImg.getBoundingClientRect();

    // Strip CSS hover transform temporarily so coordinates align cleanly
    gsap.set(galleryImages, { transform: 'none' });
    gsap.set(galleryImages, {
      transformOrigin: isTopRow ? 'top right' : 'bottom left'
    });

    // Dim everything EXCEPT active card to focus
    gsap.to('.trending-section .product-card, .arr-card, .bs-featured, .bs-card, .fps-visual-container, .glass-card', { autoAlpha: 0.3, filter: 'blur(4px)', duration: 0.4 });
    gsap.to(card, { autoAlpha: 1, filter: 'none', duration: 0.4 });

    const tl = gsap.timeline({
      onComplete: () => {
        // Reset state and remove temp clones
        galleryImages.forEach(img => {
          if (img.classList.contains('temp-flight-clone')) {
            img.remove();
          } else {
            gsap.set(img, { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, clearProps: 'transform' });
          }
        });
        gsap.to('.trending-section .product-card, .arr-card, .bs-featured, .bs-card, .fps-visual-container, .glass-card', { autoAlpha: 1, filter: 'none', duration: 0.4 });

        // Meta fetch
        const titleEl = card.querySelector('.product-name, .arr-card-name, .bs-feat-name, .bs-card-name, .fps-slide-title, .product-title');
        const title = titleEl ? titleEl.textContent.trim() : "Product";
        const priceEl = card.querySelector('.price-current, .arr-price-cur, .bs-feat-price, .bs-card-price, .fps-price, .product-price');
        const priceText = priceEl ? priceEl.textContent : "$0";
        const price = parseFloat(priceText.replace('$', '').replace(',', ''));
        const imgSrc = primaryImg.src;

        cart.push({ title, price, imgSrc, id: Date.now() });
        updateCartUI();

        // Bounce cart button & badge
        gsap.fromTo(cartBtn, { scale: 1.35, backgroundColor: 'rgba(198, 166, 107, 0.4)' }, { scale: 1, backgroundColor: '', duration: 0.4, ease: 'elastic.out(1, 0.3)' });
        if (cartBadge) {
          gsap.fromTo(cartBadge, { scale: 1.4 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
        }

        isCartAnimating = false;
        openCart();
      }
    });

    // 5-Layer Stagger Flight Path from card.html
    tl.to(galleryImages, {
      x: isTopRow ? cartCoords.x - right : cartCoords.x - left - 12,
      y: isTopRow ? cartCoords.y - y : cartCoords.y - y - height + 25,
      scale: 0,
      rotation: (index) => (index - 2) * 15,
      autoAlpha: 0,
      stagger: { from: 'end', each: 0.08 },
      duration: 1.2,
      ease: 'power3.inOut'
    });
  }

  // Bind Grid card buys
  document.querySelectorAll('.trending-section .product-card').forEach(card => {
    const btn = card.querySelector('.add-to-cart-btn');
    if (btn) {
      btn.addEventListener('click', (e) => triggerAddToCart(card, btn, e));
    }
  });

  // Bind Horizontal card buys
  document.querySelectorAll('.arr-card').forEach(card => {
    const btn = card.querySelector('.arr-add-btn');
    if (btn) {
      btn.addEventListener('click', (e) => triggerAddToCart(card, btn, e));
    }
  });

  // Bind Best Sellers buys
  document.querySelectorAll('.bs-featured').forEach(card => {
    const btn = card.querySelector('.bs-feat-add-btn');
    if (btn) {
      btn.addEventListener('click', (e) => triggerAddToCart(card, btn, e));
    }
  });

  document.querySelectorAll('.bs-card').forEach(card => {
    const btn = card.querySelector('.bs-card-add-btn');
    if (btn) {
      btn.addEventListener('click', (e) => triggerAddToCart(card, btn, e));
    }
  });

  // Bind Featured Product Showcase buys
  document.querySelectorAll('#featured-showcase').forEach(card => {
    const btn = card.querySelector('.fps-add-btn');
    if (btn) {
      btn.addEventListener('click', (e) => triggerAddToCart(card, btn, e));
    }
  });

  // Hero Add Product trigger
  window.addProductFromHero = () => {
    const title = "The Wool Overcoat";
    const price = 1240;
    const imgSrc = "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop";

    cart.push({ title, price, imgSrc, id: Date.now() });
    updateCartUI();
    
    gsap.fromTo(cartBadge, { scale: 1.4 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
    openCart();
  };
  const heroAddBtn = document.getElementById('heroProductAdd');
  if (heroAddBtn) {
    heroAddBtn.addEventListener('click', window.addProductFromHero);
  }


  /* ------------------------------------------------------------------------
     11. QUICK VIEW MODAL ACTIONS
     ------------------------------------------------------------------------ */
  const modal          = document.getElementById('quickViewModal');
  const modalScrim     = document.getElementById('modalScrim');
  const modalClose     = document.getElementById('modalClose');
  const modalLargeImg  = document.getElementById('modalLargeImg');
  const modalThumbs    = document.getElementById('modalThumbs');
  const modalCat       = document.getElementById('modalCat');
  const modalTitle     = document.getElementById('modalTitle');
  const modalPriceCur  = document.getElementById('modalPriceCurrent');
  const modalPriceOld  = document.getElementById('modalPriceOld');
  const modalDesc      = document.getElementById('modalDesc');
  const qtyMinus       = document.getElementById('qtyMinus');
  const qtyPlus        = document.getElementById('qtyPlus');
  const qtyVal         = document.getElementById('qtyVal');
  const modalAddBtn    = document.getElementById('modalAddBtn');

  let currentQty = 1;
  let activeModalProductId = null;

  function openQuickView(id) {
    const data = PRODUCTS_DATA[id];
    if (!data) return;

    activeModalProductId = id;

    // Populate details
    modalCat.textContent = data.category;
    modalTitle.textContent = data.name;
    modalPriceCur.textContent = data.priceCurrent;
    modalPriceOld.textContent = data.priceOld;
    modalDesc.textContent = data.description;
    modalLargeImg.src = data.images[0];
    modalLargeImg.alt = data.name;

    // Thumbs
    modalThumbs.innerHTML = '';
    data.images.forEach((imgSrc, idx) => {
      const thumb = document.createElement('div');
      thumb.className = `modal-thumb ${idx === 0 ? 'is-active' : ''}`;
      thumb.innerHTML = `<img src="${imgSrc}" alt="${data.name} thumb ${idx + 1}">`;
      thumb.addEventListener('click', () => {
        document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
        modalLargeImg.src = imgSrc;
      });
      modalThumbs.appendChild(thumb);
    });

    currentQty = 1;
    qtyVal.textContent = currentQty;

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.quickview-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openQuickView(btn.dataset.id);
    });
  });

  modalClose.addEventListener('click', closeQuickView);
  modalScrim.addEventListener('click', closeQuickView);

  qtyMinus.addEventListener('click', () => {
    if (currentQty > 1) {
      currentQty--;
      qtyVal.textContent = currentQty;
    }
  });

  qtyPlus.addEventListener('click', () => {
    currentQty++;
    qtyVal.textContent = currentQty;
  });

  // Modal Add Button Click state
  modalAddBtn.addEventListener('click', (e) => {
    if (!activeModalProductId) return;
    const data = PRODUCTS_DATA[activeModalProductId];

    // micro compress checks
    modalAddBtn.classList.add('is-compressing');
    const label = modalAddBtn.querySelector('.btn-label');
    const arrow = modalAddBtn.querySelector('.btn-arrow');
    const ripple = modalAddBtn.querySelector('.btn-ripple');

    if (ripple) {
      const rect = modalAddBtn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.5;
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      gsap.fromTo(ripple, { scale: 0, opacity: 0.4 }, { scale: 1, opacity: 0, duration: 0.5 });
    }

    setTimeout(() => {
      modalAddBtn.classList.remove('is-compressing');
      modalAddBtn.classList.add('is-success');
      gsap.to(label, { y: -10, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: () => {
        label.textContent = "Added ✓";
        gsap.fromTo(label, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power2.out" });
      }});
      gsap.to(arrow, { x: 12, opacity: 0, duration: 0.25, ease: "power2.in" });
    }, 200);

    setTimeout(() => {
      modalAddBtn.classList.remove('is-success');
      gsap.to(label, { y: 10, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: () => {
        label.textContent = "Add to bag";
        gsap.fromTo(label, { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power2.out" });
      }});
      gsap.fromTo(arrow, { x: -12, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "power2.out" });
    }, 2000);

    // Push multiple items based on quantity
    const price = parseFloat(data.priceCurrent.replace('$', ''));
    for (let k = 0; k < currentQty; k++) {
      cart.push({ title: data.name, price, imgSrc: data.images[0], id: Date.now() + k });
    }
    updateCartUI();

    gsap.fromTo(cartBadge, { scale: 1.4 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
    
    setTimeout(() => {
      closeQuickView();
      openCart();
    }, 500);
  });

  // Selector toggles inside modal
  document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      dot.parentElement.querySelectorAll('.color-dot').forEach(d => d.classList.remove('is-active'));
      dot.classList.add('is-active');
    });
  });

  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.querySelectorAll('.size-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });


  /* ------------------------------------------------------------------------
     12. MAGNETIC HOVER FOR BUTTONS & RIPPLES
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    const magneticEls = document.querySelectorAll('.magnetic, .icon-btn, .cart-drawer__checkout, .add-to-cart-btn, .qty-btn, .modal-close, .cat-btn, .camp-btn, .arr-add-btn, .bs-feat-add-btn, .bs-card-add-btn, .bs-cta-btn, .tms-watch-btn, .tms-modal-close, .shop-look-add-btn, .sg-modal-close, .vip-submit-btn, .lf-social-btn, .lf-scroll-top');

    magneticEls.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        if (prefersReducedMotion) return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        let strength = 0.25;
        if (el.classList.contains('cart-drawer__checkout') || el.classList.contains('add-to-cart-btn') || el.classList.contains('modal-add-btn') || el.classList.contains('cat-btn') || el.classList.contains('camp-btn') || el.classList.contains('arr-add-btn') || el.classList.contains('bs-feat-add-btn') || el.classList.contains('bs-card-add-btn') || el.classList.contains('bs-cta-btn') || el.classList.contains('tms-watch-btn') || el.classList.contains('shop-look-add-btn') || el.classList.contains('vip-submit-btn') || el.classList.contains('lf-social-btn') || el.classList.contains('lf-scroll-top')) {
          strength = 0.35;
        }

        gsap.to(el, {
          x: x * strength,
          y: y * strength,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: 'elastic.out(1, 0.4)' });
      });
    });

    // Ripple click handler for solid buttons & Explore category buttons
    document.querySelectorAll('.btn--solid, .cat-btn, .camp-btn, .arr-add-btn, .bs-feat-add-btn, .bs-card-add-btn, .bs-cta-btn, .tms-watch-btn, .shop-look-add-btn, .vip-submit-btn, .lf-scroll-top').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const ripple = btn.querySelector('.btn__ripple, .cat-btn-ripple, .camp-btn-ripple, .btn-ripple');
        if (!ripple) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.8;
        
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        
        ripple.classList.remove('is-active');
        void ripple.offsetWidth; // Force layout recalculation
        ripple.classList.add('is-active');
      });
    });
  }
  initMagneticButtons();

  /* ------------------------------------------------------------------------
     13. BEST SELLERS SECTION SCENE STAGE
     ------------------------------------------------------------------------ */
  function initBestSellers() {
    const banner = document.getElementById("best-sellers");
    if (!banner || typeof gsap === "undefined") return;

    const featCard = banner.querySelector(".bs-feat-card");
    const featInfo = banner.querySelector(".bs-feat-glass-info");
    const smallCards = gsap.utils.toArray(".best-sellers .bs-card");
    const headingLines = banner.querySelectorAll(".bs-heading-line");
    const badges = banner.querySelectorAll(".bs-badge");

    // Set starting states
    gsap.set("[data-bs-reveal='label']", { opacity: 0, y: 15 });
    gsap.set(headingLines, { opacity: 0, y: 30, filter: "blur(8px)" });
    gsap.set("[data-bs-reveal='desc']", { opacity: 0, y: 15 });
    gsap.set(featCard, { opacity: 0, y: 60, scale: 0.94 });
    gsap.set(featInfo, { opacity: 0, scale: 0.8, y: 30 });
    gsap.set(smallCards, { opacity: 0, y: 60, scale: 0.94 });
    gsap.set(badges, { opacity: 0, scale: 0.6 });

    // Scroll Trigger Entrance Timeline
    const entranceTl = gsap.timeline({
      scrollTrigger: {
        trigger: banner,
        start: "top 75%",
        once: true
      }
    });

    entranceTl.to("[data-bs-reveal='label']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
              .to(headingLines, { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.08, duration: 0.7, ease: "power3.out" }, "-=0.35")
              .to("[data-bs-reveal='desc']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.45")
              .to(featCard, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }, "-=0.4")
              .to(featInfo, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(1.4)" }, "-=0.55")
              .to(badges, { opacity: 1, scale: 1, stagger: 0.1, duration: 0.6, ease: "back.out(1.8)" }, "-=0.6")
              .to(smallCards, {
                opacity: 1,
                y: 0,
                scale: 1,
                stagger: 0.08,
                duration: 1,
                ease: "power3.out"
              }, "-=0.65")
              .add(startIdleFloat, "-=0.15");

    // Continuous floating animation (idle loop)
    function startIdleFloat() {
      if (prefersReducedMotion) return;
      
      // Floating badges
      badges.forEach((el, index) => {
        gsap.to(el, {
          y: "+=8",
          duration: 3 + index * 0.5,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: index * 0.2
        });
      });

      // Floating small cards subtle sway
      smallCards.forEach((el, index) => {
        gsap.to(el, {
          y: `+=${10 + (index % 2) * 3}`,
          duration: 3.5 + index * 0.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: index * 0.15
        });
      });
    }

    // 3D Parallax Mouse Tracking for Featured Hero Product
    let mx = 0, my = 0, cx = 0, cy = 0;
    let featBounds = null;

    featCard.parentElement.addEventListener("mouseenter", () => {
      featBounds = featCard.getBoundingClientRect();
    });

    featCard.parentElement.addEventListener("mousemove", (e) => {
      if (!featBounds || prefersReducedMotion) return;
      const px = (e.clientX - featBounds.left) / featBounds.width;
      const py = (e.clientY - featBounds.top) / featBounds.height;
      mx = px - 0.5;
      my = py - 0.5;
    });

    featCard.parentElement.addEventListener("mouseleave", () => {
      featBounds = null;
      mx = 0;
      my = 0;
      
      // Smoothly reset all parts
      gsap.to(featCard, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power3.out" });
      gsap.to(featInfo, { x: 0, y: 0, duration: 0.8, ease: "power3.out" });
      
      const imgPrimary = featCard.querySelector(".bs-feat-img-primary");
      const imgSecondary = featCard.querySelector(".bs-feat-img-secondary");
      if (imgPrimary) gsap.to(imgPrimary, { x: 0, y: 0, duration: 0.8, ease: "power3.out" });
      if (imgSecondary) gsap.to(imgSecondary, { x: 0, y: 0, duration: 0.8, ease: "power3.out" });

      badges.forEach(b => {
        gsap.to(b, { x: 0, y: 0, duration: 0.8, ease: "power3.out" });
      });
    });

    function featParallaxTick() {
      if (featBounds) {
        cx += (mx - cx) * 0.08;
        cy += (my - cy) * 0.08;

        // Rotate card
        gsap.set(featCard, {
          rotateY: cx * 10,
          rotateX: -cy * 10,
          transformPerspective: 1000
        });

        // Shift floating info glass panel
        gsap.set(featInfo, {
          x: cx * 36,
          y: cy * 36
        });

        // Drift images inside card slightly
        const imgPrimary = featCard.querySelector(".bs-feat-img-primary");
        const imgSecondary = featCard.querySelector(".bs-feat-img-secondary");
        if (imgPrimary) gsap.set(imgPrimary, { x: -cx * 15, y: -cy * 15 });
        if (imgSecondary) gsap.set(imgSecondary, { x: -cx * 15, y: -cy * 15 });

        // Drift badges based on depth
        badges.forEach((b, i) => {
          const factor = (i + 1) * 20;
          gsap.set(b, { x: cx * factor, y: cy * factor });
        });
      }
      requestAnimationFrame(featParallaxTick);
    }
    if (!prefersReducedMotion) featParallaxTick();

    // 3D Tilt for Small Cards
    const MAX_TILT_DEG = 7;
    smallCards.forEach(card => {
      let bounds = null;
      const shine = card.querySelector(".bs-card-shine");

      card.addEventListener("pointerenter", () => {
        bounds = card.getBoundingClientRect();
      });

      card.addEventListener("pointermove", (e) => {
        if (!bounds || prefersReducedMotion) return;
        const px = (e.clientX - bounds.left) / bounds.width;
        const py = (e.clientY - bounds.top) / bounds.height;
        const rotateY = (px - 0.5) * MAX_TILT_DEG * 2;
        const rotateX = (0.5 - py) * MAX_TILT_DEG * 2;

        gsap.to(card, {
          rotateX,
          rotateY,
          transformPerspective: 800,
          duration: 0.4,
          ease: "power2.out"
        });

        if (shine) {
          shine.style.background = `linear-gradient(115deg, transparent ${px * 80}%, rgba(255,255,255,0.18) ${(px * 80) + 12}%, rgba(255,255,255,0.05) ${(px * 80) + 16}%, transparent ${(px * 80) + 30}%)`;
        }
      });

      card.addEventListener("pointerleave", () => {
        bounds = null;
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
        if (shine) shine.style.background = "";
      });
    });

    // Wishlist Toggles for all Best Sellers
    banner.querySelectorAll(".wishlist-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        btn.classList.toggle("is-active");
        const heart = btn.querySelector(".heart-path");
        gsap.fromTo(heart, { scale: 1 }, { scale: 1.3, duration: 0.18, repeat: 1, yoyo: true, transformOrigin: "center" });
      });
    });

    // Quick View buttons
    banner.querySelectorAll(".quickview-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openQuickView(btn.dataset.id);
      });
    });
  }
  initBestSellers();

  /* ------------------------------------------------------------------------
     14. FEATURED PRODUCT SHOWCASE (FPS)
     ------------------------------------------------------------------------ */
  function initFeaturedShowcase() {
    const banner = document.getElementById("featured-showcase");
    const canvas = document.getElementById("fps-three-canvas");
    if (!banner || !canvas || typeof THREE === "undefined" || typeof gsap === "undefined") return;

    // --- THREE.JS SCENE SETUP ---
    let scene, camera, renderer, points, pointLight;
    let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
    
    function createCircleTexture() {
      const canvasTexture = document.createElement('canvas');
      canvasTexture.width = 16;
      canvasTexture.height = 16;
      const ctx = canvasTexture.getContext('2d');
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
      return new THREE.CanvasTexture(canvasTexture);
    }

    function initThree() {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 10;

      renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Ambient light
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
      scene.add(ambientLight);

      // Light tracking mouse
      pointLight = new THREE.PointLight(0xc6a66b, 3.5, 25);
      pointLight.position.set(0, 0, 4);
      scene.add(pointLight);

      // Warm background backlight
      const backLight = new THREE.DirectionalLight(0x8c6ec8, 1.2);
      backLight.position.set(-5, 3, -2);
      scene.add(backLight);

      // Particle Field
      const particleCount = 180;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 18;
        positions[i + 1] = (Math.random() - 0.5) * 12;
        positions[i + 2] = (Math.random() - 0.5) * 8;
      }
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        size: 0.14,
        map: createCircleTexture(),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        color: 0xc6a66b
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);

      animateThree();
    }

    function animateThree() {
      requestAnimationFrame(animateThree);

      if (points) {
        points.rotation.y += 0.0008;
        points.rotation.x += 0.0004;
      }

      if (pointLight && !prefersReducedMotion) {
        targetX += (mouseX - targetX) * 0.06;
        targetY += (mouseY - targetY) * 0.06;

        pointLight.position.x = targetX * 12;
        pointLight.position.y = -targetY * 10;
        
        camera.position.x += (targetX * 1.5 - camera.position.x) * 0.06;
        camera.position.y += (-targetY * 1.5 - camera.position.y) * 0.06;
        camera.lookAt(scene.position);
      }

      renderer.render(scene, camera);
    }

    window.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
    });

    window.addEventListener("resize", () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
    });

    initThree();

    // --- RESPONSIVE GSAP SEQUENCING ---
    const mm = gsap.matchMedia();
    const slides = gsap.utils.toArray("#featured-showcase .fps-slide");

    mm.add("(min-width: 1025px)", () => {
      // Set initial states for absolute slides
      gsap.set(slides, { opacity: 0, y: 30, autoAlpha: 0, visibility: "hidden" });
      gsap.set(slides[0], { opacity: 1, y: 0, autoAlpha: 1, visibility: "visible" });

      const pinScroll = gsap.timeline({
        scrollTrigger: {
          trigger: banner,
          start: "top top",
          end: "+=3000",
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true
        }
      });

      // Step 1: Scale product in
      pinScroll.fromTo(".fps-visual-container", 
        { scale: 0.9, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "power2.out" }
      );

      // Step 2: Slide 1 -> Slide 2 (Craft / Specs)
      pinScroll.to(slides[0], { opacity: 0, y: -35, autoAlpha: 0, duration: 0.5, ease: "power2.inOut" })
               .fromTo(slides[1], 
                 { opacity: 0, y: 35, autoAlpha: 0, visibility: "hidden" },
                 { opacity: 1, y: 0, autoAlpha: 1, visibility: "visible", duration: 0.5, ease: "power2.inOut" },
                 "-=0.25"
               );

      // Step 3: Zoom into fabric Loupe
      pinScroll.to("#fpsFabricLoupe", {
        clipPath: "circle(40% at 50% 50%)",
        webkitClipPath: "circle(40% at 50% 50%)",
        duration: 0.8,
        ease: "power3.out"
      })
      .to("#fpsFabricLoupe img", {
        scale: 1,
        duration: 0.8,
        ease: "power3.out"
      }, "<")
      .to(".fps-visual-container", {
        scale: 1.08,
        duration: 0.8,
        ease: "power3.out"
      }, "<");

      // Step 4: Fabric loupe zoom out + Slide 2 -> Slide 3 (Selectors)
      pinScroll.to("#fpsFabricLoupe", {
        clipPath: "circle(0% at 50% 50%)",
        webkitClipPath: "circle(0% at 50% 50%)",
        duration: 0.6,
        ease: "power3.in"
      })
      .to("#fpsFabricLoupe img", {
        scale: 1.2,
        duration: 0.6,
        ease: "power3.in"
      }, "<")
      .to(".fps-visual-container", {
        scale: 1,
        duration: 0.6,
        ease: "power3.in"
      }, "<")
      .to(slides[1], { opacity: 0, y: -35, autoAlpha: 0, duration: 0.5, ease: "power2.inOut" }, "-=0.3")
      .fromTo(slides[2],
        { opacity: 0, y: 35, autoAlpha: 0, visibility: "hidden" },
        { opacity: 1, y: 0, autoAlpha: 1, visibility: "visible", duration: 0.5, ease: "power2.inOut" },
        "-=0.25"
      );

      // Step 5: Slide 3 -> Slide 4 (CTAs)
      pinScroll.to(slides[2], { opacity: 0, y: -35, autoAlpha: 0, duration: 0.5, ease: "power2.inOut" })
               .fromTo(slides[3],
                 { opacity: 0, y: 35, autoAlpha: 0, visibility: "hidden" },
                 { opacity: 1, y: 0, autoAlpha: 1, visibility: "visible", duration: 0.5, ease: "power2.inOut" },
                 "-=0.25"
               );

      // Step 6: exit fade
      pinScroll.to(".fps-grid", {
        opacity: 0.1,
        y: -40,
        duration: 0.6,
        ease: "power2.in"
      });
    });

    // --- INTERACTIVE HOVER / MOUSE TILT ON DESKTOP ---
    const visContainer = banner.querySelector(".fps-visual-container");
    const mainImages = banner.querySelectorAll(".fps-prod-img");
    const glassLabels = banner.querySelectorAll(".fps-glass-label");
    const shine = banner.querySelector(".fps-prod-shine");
    let visBounds = null;

    visContainer.addEventListener("mouseenter", () => {
      visBounds = visContainer.getBoundingClientRect();
    });

    visContainer.addEventListener("mousemove", (e) => {
      if (!visBounds || prefersReducedMotion) return;
      const px = (e.clientX - visBounds.left) / visBounds.width;
      const py = (e.clientY - visBounds.top) / visBounds.height;
      
      const rx = (0.5 - py) * 12; // tilt up to 6deg
      const ry = (px - 0.5) * 12;

      gsap.to(visContainer, {
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 800,
        duration: 0.4,
        ease: "power2.out"
      });

      // Shift floating glass labels based on depth parameters
      glassLabels.forEach(lbl => {
        const factor = parseFloat(lbl.dataset.depth) || 0.15;
        const lx = (px - 0.5) * factor * 110;
        const ly = (py - 0.5) * factor * 110;
        gsap.to(lbl, { x: lx, y: ly, duration: 0.4, ease: "power2.out" });
      });

      if (shine) {
        shine.style.background = `linear-gradient(115deg, transparent ${px * 80}%, rgba(255,255,255,0.15) ${(px * 80) + 12}%, rgba(255,255,255,0.03) ${(px * 80) + 16}%, transparent ${(px * 80) + 30}%)`;
      }
    });

    visContainer.addEventListener("mouseleave", () => {
      visBounds = null;
      gsap.to(visContainer, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
      
      glassLabels.forEach(lbl => {
        gsap.to(lbl, { x: 0, y: 0, duration: 0.6, ease: "power3.out" });
      });

      if (shine) shine.style.background = "";
    });

    // --- SWATCH COLOR CLICK HANDLERS ---
    const swatches = banner.querySelectorAll(".fps-color-options .color-dot");
    swatches.forEach(swatch => {
      swatch.addEventListener("click", () => {
        swatches.forEach(s => s.classList.remove("is-active"));
        swatch.classList.add("is-active");

        const targetColor = swatch.dataset.color;
        
        mainImages.forEach(img => {
          if (img.dataset.color === targetColor) {
            img.classList.add("is-active");
            gsap.fromTo(img, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" });
          } else {
            img.classList.remove("is-active");
          }
        });
      });
    });

    // --- SIZE SELECTOR CLICK ---
    const sizeBtns = banner.querySelectorAll(".fps-size-options .size-btn");
    sizeBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        sizeBtns.forEach(b => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });

    // --- QUANTITY INCREMENTORS ---
    const minusBtn = document.getElementById("fpsQtyMinus");
    const plusBtn = document.getElementById("fpsQtyPlus");
    const qtyVal = document.getElementById("fpsQtyVal");
    let currentQtyVal = 1;

    if (minusBtn && plusBtn && qtyVal) {
      minusBtn.addEventListener("click", () => {
        if (currentQtyVal > 1) {
          currentQtyVal--;
          qtyVal.textContent = currentQtyVal;
        }
      });
      plusBtn.addEventListener("click", () => {
        if (currentQtyVal < 99) {
          currentQtyVal++;
          qtyVal.textContent = currentQtyVal;
        }
      });
    }

    // --- WISHLIST TOGGLE ---
    const wlBtn = banner.querySelector(".fps-wishlist-btn");
    if (wlBtn) {
      wlBtn.addEventListener("click", () => {
        wlBtn.classList.toggle("is-active");
        const heart = wlBtn.querySelector(".heart-path");
        gsap.fromTo(heart, { scale: 1 }, { scale: 1.3, duration: 0.18, repeat: 1, yoyo: true, transformOrigin: "center" });
      });
    }
  }
  initFeaturedShowcase();

  /* ------------------------------------------------------------------------
     15. BRAND STORY SECTION (BS)
     ------------------------------------------------------------------------ */
  function initBrandStory() {
    const banner = document.getElementById("brand-story");
    if (!banner || typeof gsap === "undefined") return;
    
    const scenes = gsap.utils.toArray(".brand-story .bs-scene");
    const milestones = gsap.utils.toArray(".bs-milestone");
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      // Set initial states for absolute scenes
      gsap.set(scenes, { opacity: 0, scale: 0.97, y: 20, autoAlpha: 0, visibility: "hidden" });
      gsap.set(scenes[0], { opacity: 1, scale: 1, y: 0, autoAlpha: 1, visibility: "visible" });
      gsap.set(milestones, { opacity: 0, y: 20 });
      gsap.set("#bsTimelineLine", { scaleX: 0 });

      const bsTl = gsap.timeline({
        scrollTrigger: {
          trigger: banner,
          start: "top top",
          end: "+=4000",
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true
        }
      });

      // Scene 1: Mask visual transitions
      bsTl.fromTo(".scene-one .bs-img", 
        { filter: "blur(12px) brightness(0.5)", scale: 1.08 },
        { filter: "blur(0px) brightness(0.8)", scale: 1, duration: 0.8, ease: "power2.out" }
      );
      bsTl.from(".scene-one .bs-quote-card", { opacity: 0, scale: 0.8, x: 30, duration: 0.6, ease: "back.out(1.4)" }, "-=0.4");

      // Transition Scene 1 -> Scene 2
      bsTl.to(scenes[0], { opacity: 0, scale: 0.96, y: -20, autoAlpha: 0, duration: 0.8, ease: "power2.inOut" })
          .fromTo(scenes[1], 
            { opacity: 0, scale: 0.96, y: 20, autoAlpha: 0, visibility: "hidden" },
            { opacity: 1, scale: 1, y: 0, autoAlpha: 1, visibility: "visible", duration: 0.8, ease: "power2.inOut" },
            "-=0.4"
          );

      // Scene 2 Spec Cards Stagger
      bsTl.from(".scene-two .bs-spec-card", {
        opacity: 0,
        scale: 0.8,
        y: 30,
        stagger: 0.15,
        duration: 0.7,
        ease: "back.out(1.5)"
      }, "-=0.3");

      // Transition Scene 2 -> Scene 3
      bsTl.to(scenes[1], { opacity: 0, scale: 0.96, y: -20, autoAlpha: 0, duration: 0.8, ease: "power2.inOut" })
          .fromTo(scenes[2],
            { opacity: 0, scale: 0.96, y: 20, autoAlpha: 0, visibility: "hidden" },
            { opacity: 1, scale: 1, y: 0, autoAlpha: 1, visibility: "visible", duration: 0.8, ease: "power2.inOut" },
            "-=0.4"
          );

      // Scene 3 Horizontal Timeline Build
      bsTl.to("#bsTimelineLine", { scaleX: 1, duration: 1.2, ease: "none" });

      milestones.forEach((stone, idx) => {
        bsTl.to(stone, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          onStart: () => stone.classList.add("is-active"),
          onReverseComplete: () => stone.classList.remove("is-active")
        }, `-=${1.2 - idx * 0.18}`);
      });

      // Transition Scene 3 -> Scene 4
      bsTl.to(scenes[2], { opacity: 0, scale: 0.96, y: -20, autoAlpha: 0, duration: 0.8, ease: "power2.inOut" })
          .fromTo(scenes[3],
            { opacity: 0, scale: 0.96, y: 20, autoAlpha: 0, visibility: "hidden" },
            { opacity: 1, scale: 1, y: 0, autoAlpha: 1, visibility: "visible", duration: 0.8, ease: "power2.inOut" },
            "-=0.4"
          );

      // Scene 4 Stats Reveal
      bsTl.from(".scene-four .bs-stat-card", {
        opacity: 0,
        scale: 0.8,
        y: 35,
        stagger: 0.18,
        duration: 0.7,
        ease: "back.out(1.5)"
      }, "-=0.2");

      bsTl.fromTo(".scene-four .stat-num",
        { textContent: 0 },
        {
          textContent: (idx, target) => target.parentElement.classList.contains("st-one") ? 75 : 100,
          snap: { textContent: 1 },
          duration: 0.8,
          ease: "power1.out"
        },
        "-=0.5"
      );

      bsTl.from(".bs-cta-btn", { opacity: 0, y: 15, duration: 0.4, ease: "power2.out" }, "-=0.2");

      // Exit fade
      bsTl.to(".bs-scene-grid, .bs-bg", { opacity: 0.1, y: -30, duration: 0.5 });
    });

    // 3D Visual Tilt Mouse interactions
    const visualWraps = banner.querySelectorAll(".bs-visual-wrap");
    visualWraps.forEach(wrap => {
      let bounds = null;
      const cards = wrap.querySelectorAll(".bs-quote-card, .bs-spec-card, .bs-stat-card");

      wrap.addEventListener("mouseenter", () => {
        bounds = wrap.getBoundingClientRect();
      });

      wrap.addEventListener("mousemove", (e) => {
        if (!bounds || prefersReducedMotion) return;
        const px = (e.clientX - bounds.left) / bounds.width;
        const py = (e.clientY - bounds.top) / bounds.height;
        
        const rx = (0.5 - py) * 10;
        const ry = (px - 0.5) * 10;

        gsap.to(wrap, {
          rotateX: rx,
          rotateY: ry,
          transformPerspective: 800,
          duration: 0.4,
          ease: "power2.out"
        });

        // Drift floating child badges based on depth offsets
        cards.forEach(card => {
          const factor = parseFloat(card.dataset.depth) || 0.15;
          const cx = (px - 0.5) * factor * 110;
          const cy = (py - 0.5) * factor * 110;
          gsap.to(card, { x: cx, y: cy, duration: 0.4, ease: "power2.out" });
        });
      });

      wrap.addEventListener("mouseleave", () => {
        bounds = null;
        gsap.to(wrap, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
        cards.forEach(card => {
          gsap.to(card, { x: 0, y: 0, duration: 0.6, ease: "power3.out" });
        });
      });
    });
  }
  initBrandStory();

  /* ------------------------------------------------------------------------
     16. CUSTOMER REVIEWS & TESTIMONIALS (TMS)
     ------------------------------------------------------------------------ */
  function initTestimonials() {
    const banner = document.getElementById("testimonials-section");
    if (!banner || typeof gsap === "undefined") return;

    // --- INFINITE MARQUEE CLONE AND START ---
    const tracks = banner.querySelectorAll(".tms-wall-track");
    tracks.forEach(track => {
      const items = Array.from(track.children);
      items.forEach(item => {
        const clone = item.cloneNode(true);
        track.appendChild(clone);
      });
    });

    // Run marquee loops
    gsap.to("#tmsTrack1", {
      xPercent: -50,
      ease: "none",
      repeat: -1,
      duration: 30
    });

    gsap.set("#tmsTrack2", { xPercent: -50 });
    gsap.to("#tmsTrack2", {
      xPercent: 0,
      ease: "none",
      repeat: -1,
      duration: 35
    });

    gsap.to("#tmsTrack3", {
      xPercent: -50,
      ease: "none",
      repeat: -1,
      duration: 28
    });

    // Pause on hover
    tracks.forEach(track => {
      let tween = gsap.getTweensOf(track)[0];
      if (tween) {
        track.addEventListener("mouseenter", () => tween.pause());
        track.addEventListener("mouseleave", () => tween.play());
      }
    });

    // --- GSAP SCROLLTRIGGER ENTRANCE ---
    const headingLines = banner.querySelectorAll(".tms-heading-line");
    const statCards = banner.querySelectorAll(".tms-stat-card");
    const stats = banner.querySelectorAll(".tms-stat-number");

    // Starting states
    gsap.set("[data-tms-reveal='eyebrow']", { opacity: 0, y: 15 });
    gsap.set(headingLines, { opacity: 0, y: 30, filter: "blur(8px)" });
    gsap.set("[data-tms-reveal='desc']", { opacity: 0, y: 15 });
    gsap.set(statCards, { opacity: 0, scale: 0.9, y: 30 });
    gsap.set(".tms-video-card", { opacity: 0, scale: 0.94, y: 40 });
    gsap.set(".tms-wall", { opacity: 0, y: 50 });

    const tmsTl = gsap.timeline({
      scrollTrigger: {
        trigger: banner,
        start: "top 75%",
        once: true
      }
    });

    tmsTl.to("[data-tms-reveal='eyebrow']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
         .to(headingLines, { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.08, duration: 0.7, ease: "power3.out" }, "-=0.35")
         .to("[data-tms-reveal='desc']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.45")
         .to(statCards, { opacity: 1, scale: 1, y: 0, stagger: 0.08, duration: 0.7, ease: "power3.out" }, "-=0.3")
         .to(".tms-video-card", { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.65")
         .to(".tms-wall", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.55");

    // Stats counter count-up trigger
    tmsTl.add(() => {
      stats.forEach(stat => {
        const target = parseFloat(stat.dataset.target);
        const decimals = parseInt(stat.dataset.decimals) || 0;
        const obj = { value: 0 };
        gsap.to(obj, {
          value: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            stat.textContent = obj.value.toFixed(decimals);
          }
        });
      });
    }, "-=1.2");

    // --- PLAY VIDEO MODAL HANDLERS ---
    const modal = document.getElementById("tmsVideoModal");
    const openBtns = banner.querySelectorAll(".tms-play-btn, .tms-watch-btn");
    const closeBtn = document.getElementById("tmsModalClose");
    const scrim = document.getElementById("tmsModalScrim");

    function openModal() {
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
      gsap.fromTo("#tmsVideoModal .tms-modal-content", 
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }
      );
    }

    function closeModal() {
      gsap.to("#tmsVideoModal .tms-modal-content", {
        scale: 0.85,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          modal.classList.remove("is-open");
          document.body.style.overflow = "";
        }
      });
    }

    openBtns.forEach(btn => btn.addEventListener("click", openModal));
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (scrim) scrim.addEventListener("click", closeModal);

    // Escape key binds
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    // --- 3D TILT ON HOVER FOR ALL CARDS ---
    const tiltCards = banner.querySelectorAll("[data-tms-tilt]");
    tiltCards.forEach(card => {
      let bounds = null;
      card.addEventListener("mouseenter", () => {
        bounds = card.getBoundingClientRect();
      });

      card.addEventListener("mousemove", (e) => {
        if (!bounds || prefersReducedMotion) return;
        const px = (e.clientX - bounds.left) / bounds.width;
        const py = (e.clientY - bounds.top) / bounds.height;
        const rotateY = (px - 0.5) * 8; // tilt up to 4 degrees
        const rotateX = (0.5 - py) * 8;

        gsap.to(card, {
          rotateX,
          rotateY,
          transformPerspective: 800,
          duration: 0.4,
          ease: "power2.out"
        });
      });

      card.addEventListener("mouseleave", () => {
        bounds = null;
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
      });
    });
  }
  initTestimonials();

  /* ------------------------------------------------------------------------
     17. INSTAGRAM / SOCIAL GALLERY (SG)
     ------------------------------------------------------------------------ */
  function initSocialGallery() {
    const section = document.getElementById("social-gallery");
    if (!section || typeof gsap === "undefined") return;
    
    // --- INFINITE MARQUEE CLONE ---
    const tracks = section.querySelectorAll(".sg-marquee-track");
    tracks.forEach(track => {
      const items = Array.from(track.children);
      items.forEach(item => {
        const clone = item.cloneNode(true);
        track.appendChild(clone);
      });
    });

    // Run marquee loops
    gsap.to("#sgTrack1", {
      xPercent: -50,
      ease: "none",
      repeat: -1,
      duration: 25
    });

    gsap.set("#sgTrack2", { xPercent: -50 });
    gsap.to("#sgTrack2", {
      xPercent: 0,
      ease: "none",
      repeat: -1,
      duration: 28
    });

    // Pause on hover
    tracks.forEach(track => {
      let tween = gsap.getTweensOf(track)[0];
      if (tween) {
        track.addEventListener("mouseenter", () => tween.pause());
        track.addEventListener("mouseleave", () => tween.play());
      }
    });

    // --- GSAP SCROLLTRIGGER ENTRANCE ---
    const headingLines = section.querySelectorAll(".sg-heading-line");
    const masonryCards = section.querySelectorAll(".sg-masonry-card");
    const featuredLook = section.querySelector(".sg-feat-outfit-card");
    
    // Set initial states
    gsap.set("[data-sg-reveal='eyebrow']", { opacity: 0, y: 15 });
    gsap.set(headingLines, { opacity: 0, y: 30, filter: "blur(8px)" });
    gsap.set("[data-sg-reveal='desc']", { opacity: 0, y: 15 });
    gsap.set(masonryCards, { opacity: 0, scale: 0.94, y: 35 });
    gsap.set(featuredLook, { opacity: 0, scale: 0.94, y: 40 });
    gsap.set(".sg-marquee-wrapper", { opacity: 0, y: 40 });

    const sgTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        once: true
      }
    });

    sgTl.to("[data-sg-reveal='eyebrow']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to(headingLines, { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.08, duration: 0.7, ease: "power3.out" }, "-=0.35")
        .to("[data-sg-reveal='desc']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.45")
        .to(masonryCards, { opacity: 1, scale: 1, y: 0, stagger: 0.08, duration: 0.65, ease: "power3.out" }, "-=0.3")
        .to(featuredLook, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
        .to(".sg-marquee-wrapper", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.45");

    // --- HOTSPOT INTERACTIONS ---
    const hotspots = section.querySelectorAll(".sg-hotspot");
    hotspots.forEach(hs => {
      const dot = hs.querySelector(".hotspot-dot");
      
      // On mobile/tablet, tap toggles active class to show popup
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        const isActive = hs.classList.contains("is-active");
        hotspots.forEach(h => h.classList.remove("is-active"));
        if (!isActive) {
          hs.classList.add("is-active");
        }
      });

      // Binds add-to-bag clicks within hotspots
      const addBtn = hs.querySelector(".popup-add-btn");
      if (addBtn) {
        addBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const prodId = parseInt(addBtn.dataset.id) || 12;
          const targetProduct = products.find(p => p.id === prodId);
          if (targetProduct) {
            cart.push({ title: targetProduct.name, price: parseFloat(targetProduct.priceCurrent.replace('$', '')), imgSrc: targetProduct.images[0], id: Date.now() });
            updateCartUI();
            
            const btnRect = addBtn.getBoundingClientRect();
            createFlyParticle(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, targetProduct.images[0]);
            
            const origLabel = addBtn.textContent;
            addBtn.textContent = "Added ✓";
            addBtn.style.background = "#fff";
            addBtn.style.color = "#000";
            setTimeout(() => {
              addBtn.textContent = origLabel;
              addBtn.style.background = "";
              addBtn.style.color = "";
            }, 1500);
          }
        });
      }
    });

    // Close hotspots when clicking outside
    document.addEventListener("click", () => {
      hotspots.forEach(hs => hs.classList.remove("is-active"));
    });

    // --- FULLSCREEN IMAGE MODAL ---
    const modal = document.getElementById("sgImageModal");
    const closeBtn = document.getElementById("sgModalClose");
    const scrim = document.getElementById("sgModalScrim");
    
    // Shoppable items mock mapping
    const mockPostData = {
      1: {
        username: "@amelie.v",
        location: "Paris, France",
        caption: "Autumn layering in heavy virgin wool overcoats. A blend of classic luxury with clean utility elements.",
        likes: "♥ 1,248 Likes",
        shopImg: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=150&auto=format&fit=crop",
        shopTitle: "Wool Cashmere Coat",
        shopPrice: "$1,240.00",
        shopId: 12
      },
      2: {
        username: "@marcus.k",
        location: "Berlin, Germany",
        caption: "Tailored trouser cuts matching minimalist leather sneakers. Quiet structural details for daily city moves.",
        likes: "♥ 985 Likes",
        shopImg: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop",
        shopTitle: "Tailored Trousers",
        shopPrice: "$310.00",
        shopId: 18
      },
      3: {
        username: "@elena.r",
        location: "Milan, Italy",
        caption: "Warm sandblasted box calf leather totes reflecting afternoon sunlight. Generous storage and structural seams.",
        likes: "♥ 2,410 Likes",
        shopImg: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=150&auto=format&fit=crop",
        shopTitle: "Leather Tote Bag",
        shopPrice: "$380.00",
        shopId: 13
      },
      4: {
        username: "@kenji.t",
        location: "Tokyo, Japan",
        caption: "Minimalist street profile displaying oversized hoodies. Loopback cotton weave structured with rib-knit cuffs.",
        likes: "♥ 1,605 Likes",
        shopImg: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=150&auto=format&fit=crop",
        shopTitle: "Sartorial Hoodie",
        shopPrice: "$295.00",
        shopId: 17
      },
      5: {
        username: "@chloe.m",
        location: "New York, USA",
        caption: "Sartorial coat details walking down Manhattan blocks. Dense lining overlay paired with premium wool collars.",
        likes: "♥ 3,112 Likes",
        shopImg: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=150&auto=format&fit=crop",
        shopTitle: "Wool Cashmere Coat",
        shopPrice: "$1,240.00",
        shopId: 12
      },
      6: {
        username: "@sofia.b",
        location: "Rome, Italy",
        caption: "Woven accessories, luxury details, and automatic watch sapphire domes reflecting historical architecture.",
        likes: "♥ 1,024 Likes",
        shopImg: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=150&auto=format&fit=crop",
        shopTitle: "Classic Watch",
        shopPrice: "$350.00",
        shopId: 11
      }
    };

    masonryCards.forEach(card => {
      card.addEventListener("click", () => {
        const id = card.dataset.id;
        const imgUrl = card.querySelector(".sg-card-img").src;
        const data = mockPostData[id];
        if (!data) return;

        // Populate Modal Fields
        document.getElementById("sgModalLargeImg").src = imgUrl;
        document.getElementById("sgModalUsername").textContent = data.username;
        document.getElementById("sgModalLocation").textContent = data.location;
        document.getElementById("sgModalCaption").textContent = data.caption;
        document.getElementById("sgModalLikes").textContent = data.likes;
        document.getElementById("sgModalShopImg").src = data.shopImg;
        document.getElementById("sgModalShopTitle").textContent = data.shopTitle;
        document.getElementById("sgModalShopPrice").textContent = data.shopPrice;
        
        const shopAddBtn = document.getElementById("sgModalShopAddBtn");
        shopAddBtn.dataset.id = data.shopId;

        // Open Modal
        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
        gsap.fromTo("#sgImageModal .sg-modal-content",
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }
        );
      });
    });

    // Binds Add to Bag in Modal
    const modalShopAddBtn = document.getElementById("sgModalShopAddBtn");
    if (modalShopAddBtn) {
      modalShopAddBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const prodId = parseInt(modalShopAddBtn.dataset.id) || 12;
        const targetProduct = products.find(p => p.id === prodId);
        if (targetProduct) {
          cart.push({ title: targetProduct.name, price: parseFloat(targetProduct.priceCurrent.replace('$', '')), imgSrc: targetProduct.images[0], id: Date.now() });
          updateCartUI();
          
          const btnRect = modalShopAddBtn.getBoundingClientRect();
          createFlyParticle(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, targetProduct.images[0]);
          
          const origLabel = modalShopAddBtn.textContent;
          modalShopAddBtn.textContent = "Added ✓";
          modalShopAddBtn.style.background = "#fff";
          modalShopAddBtn.style.color = "#000";
          setTimeout(() => {
            modalShopAddBtn.textContent = origLabel;
            modalShopAddBtn.style.background = "";
            modalShopAddBtn.style.color = "";
          }, 1500);
        }
      });
    }

    function closeModal() {
      gsap.to("#sgImageModal .sg-modal-content", {
        scale: 0.85,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          modal.classList.remove("is-open");
          document.body.style.overflow = "";
        }
      });
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (scrim) scrim.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    // --- 3D TILT ON HOVER FOR MASONRY CARDS ---
    const tiltCards = section.querySelectorAll("[data-sg-tilt]");
    tiltCards.forEach(card => {
      let bounds = null;
      card.addEventListener("mouseenter", () => {
        bounds = card.getBoundingClientRect();
      });

      card.addEventListener("mousemove", (e) => {
        if (!bounds || prefersReducedMotion) return;
        const px = (e.clientX - bounds.left) / bounds.width;
        const py = (e.clientY - bounds.top) / bounds.height;
        const rotateY = (px - 0.5) * 8; 
        const rotateX = (0.5 - py) * 8;

        gsap.to(card, {
          rotateX,
          rotateY,
          transformPerspective: 800,
          duration: 0.4,
          ease: "power2.out"
        });
      });

      card.addEventListener("mouseleave", () => {
        bounds = null;
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
      });
    });
  }
  initSocialGallery();

  /* ------------------------------------------------------------------------
     18. PREMIUM NEWSLETTER & VIP MEMBERSHIP (VIP)
     ------------------------------------------------------------------------ */
  function initVIPClub() {
    const banner = document.getElementById("vip-club-section");
    if (!banner || typeof gsap === "undefined") return;

    // --- CONTINUOUS FLOATING BADGES ---
    const badges = banner.querySelectorAll(".vip-float-badge");
    badges.forEach((badge, idx) => {
      const depth = parseFloat(badge.dataset.depth) || 0.15;
      gsap.to(badge, {
        y: "+=22",
        rotation: idx % 2 === 0 ? "+=6" : "-=6",
        duration: 3 + idx * 0.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    // --- GSAP SCROLLTRIGGER ENTRANCE ---
    const headingLines = banner.querySelectorAll(".vip-heading-line");
    const benefits = banner.querySelectorAll(".vip-benefit-item");
    const stats = banner.querySelectorAll(".vip-stat-num");
    const card = document.getElementById("vipMembershipCard");

    // Starting states
    gsap.set("[data-vip-reveal='eyebrow']", { opacity: 0, y: 15 });
    gsap.set(headingLines, { opacity: 0, y: 30, filter: "blur(8px)" });
    gsap.set("[data-vip-reveal='desc']", { opacity: 0, y: 15 });
    gsap.set(benefits, { opacity: 0, x: -30 });
    gsap.set(card, { opacity: 0, scale: 0.93, y: 40 });
    gsap.set(badges, { opacity: 0, scale: 0.8 });

    const vipTl = gsap.timeline({
      scrollTrigger: {
        trigger: banner,
        start: "top 75%",
        once: true
      }
    });

    vipTl.to("[data-vip-reveal='eyebrow']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
         .to(headingLines, { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.08, duration: 0.7, ease: "power3.out" }, "-=0.3")
         .to("[data-vip-reveal='desc']", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.45")
         .to(benefits, { opacity: 1, x: 0, stagger: 0.1, duration: 0.6, ease: "power2.out" }, "-=0.3")
         .to(card, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
         .to(badges, { opacity: 1, scale: 1, stagger: 0.1, duration: 0.6, ease: "back.out(1.5)" }, "-=0.4");

    // Stats counter count-up trigger
    vipTl.add(() => {
      stats.forEach(stat => {
        const target = parseFloat(stat.dataset.target);
        const obj = { value: 0 };
        gsap.to(obj, {
          value: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            stat.textContent = Math.floor(obj.value);
          }
        });
      });
    }, "-=1.0");

    // --- FORM SUBMIT & CONFETTI SUCCESS ---
    const form = document.getElementById("vipClubForm");
    const submitBtn = document.getElementById("vipSubmitBtn");
    
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Add Loading spinner state
        submitBtn.classList.add("is-loading");
        submitBtn.disabled = true;

        setTimeout(() => {
          // Success State
          submitBtn.classList.remove("is-loading");
          submitBtn.classList.add("is-success");

          setTimeout(() => {
            // Reveal Success overlay and trigger confetti
            card.classList.add("has-success");
            triggerConfetti();
          }, 600);

        }, 1800);
      });
    }

    // Spawns gold confetti particles
    function triggerConfetti() {
      const container = document.getElementById("vipConfettiContainer");
      if (!container) return;
      
      const colors = ["#c6a66b", "#e5c583", "#fcf2d5", "#fff", "#8a75a5"];
      for (let i = 0; i < 90; i++) {
        const p = document.createElement("div");
        p.classList.add("confetti-part");
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        p.style.left = "50%";
        p.style.top = "50%";
        
        const size = Math.random() * 6 + 4;
        p.style.width = p.style.height = `${size}px`;
        container.appendChild(p);

        // Explode directions
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 240 + 60;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        gsap.to(p, {
          x: tx,
          y: ty - Math.random() * 120, // offset upward slightly
          opacity: 0,
          scale: 0.3,
          rotation: Math.random() * 360,
          duration: Math.random() * 1.5 + 1.2,
          ease: "power2.out",
          onComplete: () => p.remove()
        });
      }
    }

    // --- 3D TILT MOUSE MOVE COORDINATES ---
    let bounds = null;
    card.addEventListener("mouseenter", () => {
      bounds = card.getBoundingClientRect();
    });

    card.addEventListener("mousemove", (e) => {
      if (!bounds || prefersReducedMotion || 'ontouchstart' in window) return;
      const px = (e.clientX - bounds.left) / bounds.width;
      const py = (e.clientY - bounds.top) / bounds.height;
      const rotateY = (px - 0.5) * 8; 
      const rotateX = (0.5 - py) * 8;

      gsap.to(card, {
        rotateX,
        rotateY,
        transformPerspective: 800,
        duration: 0.4,
        ease: "power2.out"
      });

      // Shifting floating badges coordinates relative to card tilt depth
      badges.forEach(badge => {
        const factor = parseFloat(badge.dataset.depth) || 0.15;
        const cx = (px - 0.5) * factor * 90;
        const cy = (py - 0.5) * factor * 90;
        gsap.to(badge, { x: cx, y: cy, duration: 0.4, ease: "power2.out" });
      });
    });

    card.addEventListener("mouseleave", () => {
      bounds = null;
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
      badges.forEach(badge => {
        gsap.to(badge, { x: 0, y: 0, duration: 0.6, ease: "power3.out" });
      });
    });
  }
  initVIPClub();

  /* ------------------------------------------------------------------------
     19. PREMIUM LUXURY FOOTER (LF)
     ------------------------------------------------------------------------ */
  function initLuxuryFooter() {
    const footer = document.getElementById("luxury-footer");
    if (!footer || typeof gsap === "undefined") return;

    const watermark = document.getElementById("lfWatermark");
    const contactCard = document.getElementById("lfContactCard");
    const socialBtns = footer.querySelectorAll(".lf-social-btn");
    const scrollTopBtn = document.getElementById("lfScrollTop");

    // Show/Hide Scroll to top button
    window.addEventListener("scroll", () => {
      if (window.scrollY > window.innerHeight * 0.75) {
        scrollTopBtn.classList.add("is-visible");
      } else {
        scrollTopBtn.classList.remove("is-visible");
      }
    });

    // Native smooth scroll to top
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // --- MOUSE PARALLAX ON WATERMARK AND CARD ---
    let bounds = null;
    footer.addEventListener("mouseenter", () => {
      bounds = footer.getBoundingClientRect();
    });

    footer.addEventListener("mousemove", (e) => {
      if (!bounds || prefersReducedMotion || 'ontouchstart' in window) return;
      const px = (e.clientX - bounds.left) / bounds.width;
      const py = (e.clientY - bounds.top) / bounds.height;

      // Watermark floats opposite
      const wx = (px - 0.5) * -70;
      const wy = (py - 0.5) * -40;
      gsap.to(watermark, { xPercent: -50, x: wx, y: wy, duration: 0.5, ease: "power2.out" });

      // Contact card floats with mouse
      const cx = (px - 0.5) * 50;
      const cy = (py - 0.5) * 50;
      gsap.to(contactCard, { x: cx, y: cy, duration: 0.5, ease: "power2.out" });

      // Social icons drift
      socialBtns.forEach((btn, idx) => {
        const sx = (px - 0.5) * (idx + 1) * 12;
        const sy = (py - 0.5) * (idx + 1) * 12;
        gsap.to(btn, { x: sx, y: sy, duration: 0.4, ease: "power2.out" });
      });
    });

    footer.addEventListener("mouseleave", () => {
      bounds = null;
      gsap.to(watermark, { xPercent: -50, x: 0, y: 0, duration: 0.7, ease: "power3.out" });
      gsap.to(contactCard, { x: 0, y: 0, duration: 0.7, ease: "power3.out" });
      socialBtns.forEach(btn => gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "power3.out" }));
    });

    // --- DROPDOWN SELECTORS ---
    const dropdowns = footer.querySelectorAll(".lf-dropdown");
    dropdowns.forEach(dd => {
      const btn = dd.querySelector(".lf-dropdown-btn");
      const label = btn.querySelector("span");
      const options = dd.querySelectorAll(".lf-dropdown-content a");

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = dd.classList.contains("is-open");
        dropdowns.forEach(d => d.classList.remove("is-open"));
        if (!isOpen) dd.classList.add("is-open");
      });

      options.forEach(opt => {
        opt.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          label.textContent = opt.dataset.val;
          dd.classList.remove("is-open");
        });
      });
    });

    document.addEventListener("click", () => {
      dropdowns.forEach(d => d.classList.remove("is-open"));
    });

    // --- THEME TOGGLE ---
    const themeToggle = document.getElementById("lfThemeToggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("theme-light");
      });
    }

    // --- GSAP SCROLLTRIGGER ENTRANCE ---
    gsap.set("[data-lf-reveal='col']", { opacity: 0, y: 40 });
    gsap.set(contactCard, { opacity: 0, scale: 0.94 });
    gsap.set(".lf-bottom-bar", { opacity: 0, y: 20 });

    const lfTl = gsap.timeline({
      scrollTrigger: {
        trigger: footer,
        start: "top 85%",
        once: true
      }
    });

    lfTl.to("[data-lf-reveal='col']", { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" })
        .to(contactCard, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.4)" }, "-=0.4")
        .to(".lf-bottom-bar", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.3");
  }
  initLuxuryFooter();

  /* ------------------------------------------------------------------------
     20. CINEMATIC PRELOADER
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const preloader = document.getElementById("lfPreloader");
    const bar = document.getElementById("preloaderProgressBar");
    const counter = document.getElementById("preloaderCounter");
    if (!preloader) return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        gsap.to(bar, { width: "100%", duration: 0.3 });
        counter.textContent = "100%";
        
        setTimeout(() => {
          gsap.to(".preloader-logo", { filter: "blur(12px)", opacity: 0, scale: 1.1, duration: 0.6, ease: "power2.in" });
          gsap.to(preloader, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut",
            onComplete: () => {
              preloader.style.display = "none";
              // Trigger entrance reveals for hero if any
              const heroTitle = document.querySelector(".hero-title");
              if (heroTitle) {
                gsap.fromTo(heroTitle, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" });
              }
            }
          });
        }, 300);
      } else {
        bar.style.width = `${progress}%`;
        counter.textContent = `${progress}%`;
      }
    }, 40);
  }
  initPreloader();

  /* ------------------------------------------------------------------------
     21. CUSTOM CURSOR
     ------------------------------------------------------------------------ */
  function initCustomCursor() {
    const cursor = document.getElementById("customCursor");
    const follower = document.getElementById("customCursorFollower");
    if (!cursor || !follower) return;

    const isTouch = "ontouchstart" in window;
    if (isTouch) {
      cursor.style.display = "none";
      follower.style.display = "none";
      return;
    }

    document.addEventListener("mousemove", (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.08 });
      gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.3, ease: "power2.out" });
    });

    document.querySelectorAll("a, button, select, input, textarea, .magnetic, [role='button']").forEach(el => {
      el.addEventListener("mouseenter", () => {
        follower.classList.add("is-hovered");
      });
      el.addEventListener("mouseleave", () => {
        follower.classList.remove("is-hovered");
      });
    });
  }
  initCustomCursor();

  /* ------------------------------------------------------------------------
     22. LOGIN / ACCOUNT MODAL
     ------------------------------------------------------------------------ */
  function initLoginModal() {
    const modal = document.getElementById("loginModal");
    const openBtn = document.getElementById("profileBtn");
    const closeBtn = document.getElementById("loginClose");
    const scrim = document.getElementById("loginScrim");
    const form = document.getElementById("loginForm");
    const submitBtn = document.getElementById("loginSubmitBtn");
    const title = document.getElementById("loginModalTitle");
    const desc = document.getElementById("loginModalDesc");
    const toggleBtn = document.getElementById("toggleRegister");
    
    if (!modal) return;

    let isRegister = false;

    function openModal() {
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (scrim) scrim.addEventListener("click", closeModal);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", (e) => {
        e.preventDefault();
        isRegister = !isRegister;
        if (isRegister) {
          title.textContent = "Register";
          desc.textContent = "Create an exclusive AURUM invitation membership.";
          submitBtn.querySelector(".btn-label-text").textContent = "REQUEST INVITATION";
          toggleBtn.textContent = "Sign In Instead";
        } else {
          title.textContent = "Sign In";
          desc.textContent = "Enter your credentials to access your luxury account.";
          submitBtn.querySelector(".btn-label-text").textContent = "ACCESS ATELIER";
          toggleBtn.textContent = "Create Invitation";
        }
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        submitBtn.classList.add("is-loading");
        submitBtn.disabled = true;

        setTimeout(() => {
          submitBtn.classList.remove("is-loading");
          submitBtn.classList.add("is-success");
          
          setTimeout(() => {
            closeModal();
            submitBtn.classList.remove("is-success");
            submitBtn.disabled = false;
            form.reset();
          }, 1000);
        }, 1500);
      });
    }
  }
  initLoginModal();

  /* ------------------------------------------------------------------------
     23. MULTI-STEP CHECKOUT MODAL
     ------------------------------------------------------------------------ */
  function initCheckoutModal() {
    const modal = document.getElementById("checkoutModal");
    const openBtn = document.querySelector(".cart-drawer__checkout");
    const closeBtn = document.getElementById("checkoutClose");
    const scrim = document.getElementById("checkoutScrim");
    const closeConfirmBtn = document.getElementById("checkoutCloseBtn");
    
    const shippingForm = document.getElementById("shippingForm");
    const paymentForm = document.getElementById("paymentForm");
    const placeOrderBtn = document.getElementById("placeOrderBtn");
    
    const panels = [
      document.getElementById("checkoutPanel1"),
      document.getElementById("checkoutPanel2"),
      document.getElementById("checkoutPanel3")
    ];
    const indicators = [
      document.getElementById("stepIndicator1"),
      document.getElementById("stepIndicator2"),
      document.getElementById("stepIndicator3")
    ];

    if (!modal) return;

    function openModal() {
      closeCart(); // close cart drawer
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
      showStep(0);
    }

    function closeModal() {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
      if (shippingForm) shippingForm.reset();
      if (paymentForm) paymentForm.reset();
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (scrim) scrim.addEventListener("click", closeModal);
    if (closeConfirmBtn) closeConfirmBtn.addEventListener("click", closeModal);

    function showStep(index) {
      panels.forEach((p, idx) => {
        if (idx === index) {
          p.classList.add("is-active");
        } else {
          p.classList.remove("is-active");
        }
      });

      indicators.forEach((ind, idx) => {
        if (idx <= index) {
          ind.classList.add("is-active");
          if (idx < index) ind.classList.add("is-complete");
        } else {
          ind.classList.remove("is-active", "is-complete");
        }
      });
    }

    if (shippingForm) {
      shippingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        showStep(1);
      });
    }

    if (paymentForm) {
      paymentForm.addEventListener("submit", (e) => {
        e.preventDefault();
        placeOrderBtn.classList.add("is-loading");
        placeOrderBtn.disabled = true;

        setTimeout(() => {
          placeOrderBtn.classList.remove("is-loading");
          placeOrderBtn.classList.add("is-success");

          const orderId = `ORDER #AUR-${Math.floor(10000 + Math.random() * 90000)}`;
          const orderTag = document.getElementById("checkoutOrderNumber");
          if (orderTag) orderTag.textContent = orderId;

          setTimeout(() => {
            showStep(2);
            placeOrderBtn.classList.remove("is-success");
            placeOrderBtn.disabled = false;
            
            // Empty cart
            cart = [];
            updateCartUI();
          }, 800);

        }, 1600);
      });
    }
  }
  initCheckoutModal();

  /* ------------------------------------------------------------------------
     24. LIVE SEARCH SUGGESTIONS
     ------------------------------------------------------------------------ */
  function initSearchOverlay() {
    const searchInput = document.getElementById("searchInput");
    const suggestionsBox = document.querySelector(".search-overlay__suggestions");
    if (!searchInput || !suggestionsBox) return;

    const mockSearchItems = [
      "Cashmere Tailored Coat",
      "Raw Silk Scarf",
      "Atelier Pleated Knitwear",
      "Minimal Calfskin Tote Bag",
      "Sartorial French Terry Hoodie",
      "Bespoke Wool Trousers"
    ];

    searchInput.addEventListener("input", () => {
      const val = searchInput.value.toLowerCase().trim();
      suggestionsBox.innerHTML = "";

      if (val.length === 0) {
        mockSearchItems.forEach(item => {
          const span = document.createElement("span");
          span.textContent = item;
          span.addEventListener("click", () => {
            searchInput.value = item;
          });
          suggestionsBox.appendChild(span);
        });
      } else {
        const filtered = mockSearchItems.filter(item => item.toLowerCase().includes(val));
        if (filtered.length === 0) {
          const span = document.createElement("span");
          span.textContent = "No collections found";
          span.style.pointerEvents = "none";
          span.style.opacity = 0.5;
          suggestionsBox.appendChild(span);
        } else {
          filtered.forEach(item => {
            const span = document.createElement("span");
            span.innerHTML = item.replace(new RegExp(val, "gi"), (match) => `<strong>${match}</strong>`);
            span.addEventListener("click", () => {
              searchInput.value = item;
            });
            suggestionsBox.appendChild(span);
          });
        }
      }
    });
  }
  initSearchOverlay();

});
