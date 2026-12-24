'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileClose = document.getElementById('mobileClose');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  /* ------------------------------------------------------------------------
     1. Navbar Scroll Behavior (Full-Width Solid White at KPIs Section)
     ------------------------------------------------------------------------ */
  const kpisSection = document.getElementById('milestones');

  const syncHeaderState = () => {
    if (!header) return;
    if (kpisSection) {
      const triggerTop = header.offsetHeight + 12;
      header.classList.toggle('is-scrolled', kpisSection.getBoundingClientRect().top <= triggerTop);
    } else {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }
  };
  syncHeaderState();
  window.addEventListener('scroll', syncHeaderState, { passive: true });
  window.addEventListener('resize', syncHeaderState, { passive: true });

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const setDrawerOpen = (open) => {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  mobileToggle?.addEventListener('click', () => setDrawerOpen(true));
  mobileClose?.addEventListener('click', () => setDrawerOpen(false));
  mobileBackdrop?.addEventListener('click', () => setDrawerOpen(false));
  mobileLinks.forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));

  document.querySelectorAll('.mobile-dropdown-toggle, .mobile-subdropdown-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.mobile-dropdown, .mobile-subdropdown');
      if (!parent) return;
      const isOpen = parent.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     3. Single-Row Carousels (Machinery & We Specialised In) & Quick-Jump
     ------------------------------------------------------------------------ */
  const initHorizontalCarousel = (trackId, prevId, nextId, cardSelector) => {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    if (!track) return null;

    const getScrollStep = () => {
      const card = track.querySelector(cardSelector);
      if (!card) return 0;
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap || '24') || 24;
      return card.getBoundingClientRect().width + gap;
    };

    prevBtn?.addEventListener('click', () => {
      const step = getScrollStep();
      if (track.scrollLeft <= 4) {
        track.scrollTo({
          left: track.scrollWidth - track.clientWidth,
          behavior: 'smooth',
        });
      } else {
        track.scrollBy({ left: -step, behavior: 'smooth' });
      }
    });

    nextBtn?.addEventListener('click', () => {
      const step = getScrollStep();
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 4) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: step, behavior: 'smooth' });
      }
    });

    return track;
  };

  const machineryTrack = initHorizontalCarousel('machineryTrack', 'machineryPrev', 'machineryNext', '.machine-card');
  initHorizontalCarousel('specialisedTrack', 'specialisedPrev', 'specialisedNext', '.specialised-card');
  const mwpStagesTrack = initHorizontalCarousel('mwpStagesTrack', 'mwpStagesPrev', 'mwpStagesNext', '.mwp-stage-card');
  const mwpStagesIconTrack = initHorizontalCarousel('mwpStagesIconTrack', 'mwpStagesIconPrev', 'mwpStagesIconNext', '.about-feature-card');
  const roStagesIconTrack = initHorizontalCarousel('roStagesIconTrack', 'roStagesIconPrev', 'roStagesIconNext', '.about-feature-card');
  const boppFeaturesIconTrack = initHorizontalCarousel('boppFeaturesIconTrack', 'boppFeaturesIconPrev', 'boppFeaturesIconNext', '.about-feature-card');
  const fullWrapStepsIconTrack = initHorizontalCarousel('fullWrapStepsIconTrack', 'fullWrapStepsIconPrev', 'fullWrapStepsIconNext', '.about-feature-card');
  initHorizontalCarousel('mwpMachineryTrack', 'mwpMachineryPrev', 'mwpMachineryNext', '.mwp-stage-card');
  const roStagesTrack = initHorizontalCarousel('roStagesTrack', 'roStagesPrev', 'roStagesNext', '.mwp-stage-card');
  initHorizontalCarousel('roComponentsTrack', 'roComponentsPrev', 'roComponentsNext', '.mwp-stage-card');
  initHorizontalCarousel('rfcFunctionsTrack', 'rfcFunctionsPrev', 'rfcFunctionsNext', '.mwp-stage-card');
  initHorizontalCarousel('semiBlowProcessTrack', 'semiBlowPrev', 'semiBlowNext', '.mwp-stage-card');
  initHorizontalCarousel('fullBlowFeaturesTrack', 'fullBlowPrev', 'fullBlowNext', '.mwp-stage-card');
  initHorizontalCarousel('batchTypesTrack', 'batchTypesPrev', 'batchTypesNext', '.mwp-stage-card');
  initHorizontalCarousel('semiWrapProcessTrack', 'semiWrapPrev', 'semiWrapNext', '.mwp-stage-card');
  initHorizontalCarousel('fullWrapFeaturesTrack', 'fullWrapPrev', 'fullWrapNext', '.mwp-stage-card');
  initHorizontalCarousel('boppFeaturesTrack', 'boppPrev', 'boppNext', '.mwp-stage-card');
  initHorizontalCarousel('stickerFeaturesTrack', 'stickerPrev', 'stickerNext', '.mwp-stage-card');
  initHorizontalCarousel('manualShrinkTrack', 'manualShrinkPrev', 'manualShrinkNext', '.mwp-stage-card');
  initHorizontalCarousel('aboutWorksTrack', 'aboutWorksPrev', 'aboutWorksNext', '.about-work-card');
  initHorizontalCarousel('aboutProductsTrack', 'aboutProductsPrev', 'aboutProductsNext', '.about-product-card');
  initHorizontalCarousel('aboutLicensesTrack', 'aboutLicensesPrev', 'aboutLicensesNext', '.about-feature-card');
  initHorizontalCarousel('aboutStepsTrack', 'aboutStepsPrev', 'aboutStepsNext', '.about-step-card');
  initHorizontalCarousel('aboutBenefitsTrack', 'aboutBenefitsPrev', 'aboutBenefitsNext', '.about-feature-card');
  const testimonialsTrack = initHorizontalCarousel('testimonialsTrack', 'testimonialsPrev', 'testimonialsNext', '.video-card');

  const initSmoothAutoScroll = (track, containerSelector, speedPxPerSec = 28, shouldRun = null) => {
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const carouselWrap = track.closest(containerSelector);
    let isPaused = false;
    let scrollPos = track.scrollLeft;
    let lastTime = performance.now();

    carouselWrap?.addEventListener('mouseenter', () => { isPaused = true; });
    carouselWrap?.addEventListener('mouseleave', () => {
      scrollPos = track.scrollLeft;
      isPaused = false;
    });
    carouselWrap?.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
    carouselWrap?.addEventListener('touchend', () => {
      scrollPos = track.scrollLeft;
      isPaused = false;
    }, { passive: true });
    carouselWrap?.addEventListener('focusin', () => { isPaused = true; });
    carouselWrap?.addEventListener('focusout', () => {
      scrollPos = track.scrollLeft;
      isPaused = false;
    });

    const stepAutoScroll = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const modalOpen = document.getElementById('videoModal')?.classList.contains('is-open');
      const allowed = !shouldRun || shouldRun();

      if (!isPaused && !modalOpen && allowed) {
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll > 0) {
          track.style.scrollBehavior = 'auto';
          if (Math.abs(track.scrollLeft - scrollPos) > 4) {
            scrollPos = track.scrollLeft;
          }
          scrollPos += speedPxPerSec * dt;
          if (scrollPos >= maxScroll) {
            scrollPos = 0;
          }
          track.scrollLeft = scrollPos;
        }
      } else {
        track.style.scrollBehavior = '';
      }
      requestAnimationFrame(stepAutoScroll);
    };

    requestAnimationFrame(stepAutoScroll);
  };

  /* Smooth auto-scroll disabled on Services carousels; manual left/right arrows remain active. */

  // Keep hero background video playing smoothly when visible
  const heroVideo = document.querySelector('.hero-bg-video');
  if (heroVideo) {
    const ensureVideoPlay = () => {
      if (heroVideo.paused && !document.hidden) {
        heroVideo.play().catch(() => {});
      }
    };
    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              ensureVideoPlay();
            } else if (!heroVideo.paused) {
              heroVideo.pause();
            }
          });
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(heroVideo);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        heroVideo.pause();
      } else {
        ensureVideoPlay();
      }
    });
  }

  document.querySelectorAll('[data-filter]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetCat = trigger.getAttribute('data-filter');
      if (!targetCat || !machineryTrack) return;
      const targetCard = machineryTrack.querySelector(`.machine-card[data-category="${targetCat}"]`);
      if (targetCard) {
        machineryTrack.scrollTo({
          left: targetCard.offsetLeft - machineryTrack.offsetLeft,
          behavior: 'smooth',
        });
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Smooth Sequential Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced && revealEls.length) {
    // Stagger sibling .reveal elements inside the same section
    document.querySelectorAll('section, footer').forEach((container) => {
      const items = container.querySelectorAll('.reveal');
      items.forEach((el, idx) => {
        el.style.transitionDelay = `${Math.min(idx * 90, 360)}ms`;
      });
    });

    const checkRevealInView = () => {
      const viewportBottom = window.innerHeight * 0.94;
      revealEls.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportBottom) {
          el.classList.add('is-visible');
        }
      });
    };

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.94) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('reveal-pending');
      }
    });

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      );
      revealEls.forEach((el) => {
        if (el.classList.contains('reveal-pending')) {
          revealObserver.observe(el);
        }
      });
    }

    window.addEventListener('scroll', checkRevealInView, { passive: true });
  }

  /* ------------------------------------------------------------------------
     5. Hero KPI Counter Animation
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counterEls = document.querySelectorAll('[data-count]');

  if (!prefersReducedMotion) {
    counterEls.forEach((el) => {
      const target = Number(el.getAttribute('data-count'));
      if (!Number.isFinite(target)) return;

      const duration = 1200;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------------------------------------
     6. Quote Form Validation & Feedback
     ------------------------------------------------------------------------ */
  const quoteForm = document.getElementById('quoteForm');
  const formStatus = document.getElementById('formStatus');

  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!formStatus) return;

    const botField = document.getElementById('companyWebsite')?.value.trim() || '';
    if (botField) {
      return;
    }

    const fullName = document.getElementById('fullName')?.value.trim() || '';
    const companyName = document.getElementById('companyName')?.value.trim() || '';
    const phone = document.getElementById('phone')?.value.trim() || '';
    const email = document.getElementById('email')?.value.trim() || '';
    const capacity = document.getElementById('capacity')?.value || '';
    const projectLocation = document.getElementById('projectLocation')?.value.trim() || '';
    const message = document.getElementById('message')?.value.trim() || '';

    if (fullName.length < 2) {
      formStatus.textContent = 'Please enter your full name.';
      formStatus.className = 'form-status is-error';
      document.getElementById('fullName')?.focus();
      return;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      formStatus.textContent = 'Please enter a valid 10-digit mobile or WhatsApp number.';
      formStatus.className = 'form-status is-error';
      document.getElementById('phone')?.focus();
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.className = 'form-status is-error';
      document.getElementById('email')?.focus();
      return;
    }

    const summaryLines = [
      `Hello Lalita Projects, I would like to request a quotation.`,
      `Name: ${fullName}`,
      companyName ? `Company: ${companyName}` : '',
      `Phone: ${phone}`,
      email ? `Email: ${email}` : '',
      `Capacity: ${capacity}`,
      projectLocation ? `Location: ${projectLocation}` : '',
      message ? `Requirements: ${message}` : ''
    ].filter(Boolean);

    const waUrl = `https://wa.me/918100768708?text=${encodeURIComponent(summaryLines.join('\n'))}`;
    const mailUrl = `mailto:infolalitaprojects@gmail.com?subject=${encodeURIComponent(`Plant Enquiry from ${fullName} (${capacity})`)}&body=${encodeURIComponent(summaryLines.join('\n'))}`;

    formStatus.innerHTML = `Thank you, <strong>${fullName.replace(/</g, '&lt;')}</strong>! Your enquiry for <strong>${capacity.replace(/</g, '&lt;')}</strong> is ready. Send it directly via <a href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a> or <a href="${mailUrl}">Email</a> for an immediate engineering response.`;
    formStatus.className = 'form-status is-success';
    quoteForm.reset();
  });

  /* ------------------------------------------------------------------------
     6b. Home Page Project Discussion Form ("Tell us what you want to build.")
     ------------------------------------------------------------------------ */
  const projectForm = document.getElementById('projectForm');
  const projectFormStatus = document.getElementById('projectFormStatus');

  projectForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!projectForm.reportValidity()) return;
    const data = new FormData(projectForm);
    const lines = [
      'Hello Lalita Projects, I would like to discuss a water plant / machinery project.',
      '',
      'Name: ' + (data.get('name') || ''),
      'Mobile: ' + (data.get('phone') || ''),
      'Email: ' + (data.get('email') || 'Not provided'),
      'Project location: ' + (data.get('location') || ''),
      'Requirement: ' + (data.get('interest') || ''),
      'Target capacity: ' + (data.get('capacity') || 'Not sure yet')
    ];
    const url = 'https://wa.me/918100768708?text=' + encodeURIComponent(lines.join('\n'));
    if (projectFormStatus) projectFormStatus.style.display = 'block';
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) window.location.href = url;
  });

  /* ------------------------------------------------------------------------
     7. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqList = document.getElementById('faqList');
  if (faqList) {
    const faqButtons = faqList.querySelectorAll('.faq-question');
    faqButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');

        faqList.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
          openItem.classList.remove('is-open');
          openItem.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        });

        if (willOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Modals (Video Testimonials & Blog Reader)
     ------------------------------------------------------------------------ */
  const videoModal = document.getElementById('videoModal');
  const videoPlayer = document.getElementById('testimonialVideoPlayer');
  const youtubePlayer = document.getElementById('testimonialYoutubePlayer');

  const blogModal = document.getElementById('blogModal');
  const blogModalCategory = document.getElementById('blogModalCategory');
  const blogModalTitle = document.getElementById('blogModalTitle');
  const blogModalBody = document.getElementById('blogModalBody');
  const blogModalCta = document.getElementById('blogModalCta');

  const galleryModal = document.getElementById('galleryModal');
  const galleryModalImage = document.getElementById('galleryModalImage');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const galleryTiles = Array.from(document.querySelectorAll('.gallery-tile'));
  let activeGalleryIndex = 0;

  const showGallerySlide = (idx) => {
    if (!galleryTiles.length || !galleryModalImage) return;
    activeGalleryIndex = (idx + galleryTiles.length) % galleryTiles.length;
    const tile = galleryTiles[activeGalleryIndex];
    galleryModalImage.src = tile.getAttribute('data-gallery-src') || '';
    galleryModalImage.alt = tile.getAttribute('data-gallery-title') || '';
  };

  const BLOG_ARTICLES = {
    'ro-setup-kolkata': {
      category: 'Industry Insights • November 6, 2026',
      title: 'RO Water Treatment Plant Setup: A Complete Guide for Businesses in Kolkata',
      html: `
        <p>Kolkata&rsquo;s groundwater presents significant quality challenges for businesses that depend on clean water. TDS levels across the city regularly exceed the 500 ppm safe drinking limit, with some areas in Howrah and North Kolkata recording readings above 1,200 ppm, alongside varying levels of iron, hardness, salts, and arsenic.</p>
        <h4>Why Kolkata Businesses Need RO Water Treatment</h4>
        <p>For food processing units, hotels, hospitals, pharmaceutical facilities, and packaged drinking water manufacturers, an RO water treatment plant setup is a regulatory and operational necessity. Reverse osmosis removes 95% to 99% of dissolved salts, heavy metals, bacteria, and viruses.</p>
        <h4>10-Stage RO Water Treatment Process</h4>
        <ul>
          <li><strong>Pre-Treatment:</strong> Raw water intake, multi-grade sand filtration (suspended solids &amp; turbidity), activated carbon filtration (chlorine, odour, organics), water softening &amp; iron removal, and 5/1-micron cartridge filtration.</li>
          <li><strong>Membrane Separation:</strong> High-pressure pump forces water through semi-permeable RO membranes, separating purified permeate from reject concentrate.</li>
          <li><strong>Post-Treatment &amp; Storage:</strong> UV steriliser, ozone disinfection for shelf life, optional mineral dosing, and stainless-steel treated water storage.</li>
        </ul>
        <h4>Regulatory Compliances in Kolkata</h4>
        <ul>
          <li><strong>FSSAI Licence:</strong> Mandatory for packaged drinking water, with monthly microbiological and quarterly chemical testing at NABL-accredited laboratories under FSSAI&rsquo;s January 2026 regime.</li>
          <li><strong>BIS Certification (IS 14543):</strong> Required for ISI-marked packaged drinking water.</li>
          <li><strong>CGWA / SWID NOC &amp; WBPCB Consent:</strong> Groundwater extraction clearance and Pollution Control Board Consent to Establish / Operate, plus Trade Licence and GST.</li>
        </ul>
        <p>Most RO plant installations in Kolkata are completed within 2 to 4 weeks, followed by 1 to 2 weeks of commissioning and operator training.</p>
      `,
    },
    'choose-turnkey-partner': {
      category: 'Industry Insights • November 6, 2026',
      title: 'How to Choose the Right Partner for a Turnkey Packaged Drinking Water Plant in India: A Complete Buyer’s Guide',
      html: `
        <p>Setting up a packaged drinking water business involves coordinating machinery procurement, plant design, regulatory approvals, and installation under a single plan. A turnkey partner places accountability with one provider from start to finish.</p>
        <h4>What a Turnkey Plant Includes</h4>
        <p>A complete turnkey solution covers site survey, CAD layout planning, water treatment (RO, sand/carbon filters, UV, ozone), bottling machinery (RFC, PET blowing), packaging equipment (labelling, wrapping, batch coding), QC laboratory setup, commissioning, and operator training.</p>
        <h4>Key Evaluation Criteria</h4>
        <ul>
          <li><strong>Experience &amp; Track Record:</strong> Verifiable installations, client references, and ISO 9001:2015 manufacturing standards.</li>
          <li><strong>Complete Machinery Range:</strong> Single-vendor supply across treatment, blowing, filling, labelling, wrapping, and coding.</li>
          <li><strong>Licensing &amp; Lab Support:</strong> Active guidance on FSSAI, BIS/ISI, CGWA/SWID, PCB consent, and NABL-aligned testing protocols.</li>
          <li><strong>After-Sales &amp; AMC:</strong> Dedicated helpline, on-site service engineers, local spare parts availability, and documented AMC programmes.</li>
        </ul>
        <h4>Red Flags to Avoid</h4>
        <ul>
          <li>No verifiable installation history or site visit opportunities.</li>
          <li>Incomplete machinery range or zero licensing support.</li>
          <li>Vague after-sales terms or unrealistically low pricing that hides inferior components.</li>
        </ul>
      `,
    },
    'site-to-commissioning': {
      category: 'Industry Insights • October 31, 2026',
      title: 'From Site Selection to Commissioning: A Complete Guide to Planning Mineral Water Projects in India',
      html: `
        <p>Launching a successful mineral water plant in India demands a structured sequence covering site evaluation, raw water testing, regulatory clearances, machinery selection, and operational readiness.</p>
        <h4>Phase 1: Site Selection &amp; Raw Water Testing</h4>
        <p>Choose an accessible industrial or highway-connected site with reliable water supply and adequate space for treatment, bottling, and warehousing. Always test the raw water source at a NABL-accredited laboratory for TDS, hardness, iron, arsenic, fluoride, pH, and microbial load before sizing machinery.</p>
        <h4>Phase 2: Licensing &amp; FSSAI&rsquo;s Testing Regime</h4>
        <ul>
          <li><strong>Monthly:</strong> Microbiological tests (coliforms, Pseudomonas aeruginosa, Salmonella &amp; Shigella, Vibrio cholerae).</li>
          <li><strong>Quarterly:</strong> Chemical parameters (iron, manganese, nitrate, nitrite, barium, copper, aluminium).</li>
          <li><strong>Every Six Months:</strong> Pesticide residues, container migration tests, and full-parameter analysis, plus CPCB EPR registration for plastic packaging.</li>
        </ul>
        <h4>Phase 3 &amp; 4: Machinery, Installation &amp; Commissioning</h4>
        <p>Integrate pre-treatment, RO membranes, UV, ozonation, mineral dosing, SS storage, rotary RFC filling, labelling, and shrink wrapping. Prepare civil flooring, drainage, 3-phase power, and QC lab space before commissioning trial runs and operator training (typically 45&ndash;90 days).</p>
      `,
    },
    'bis-guide': {
      category: 'Licensing & Compliance',
      title: 'Complete Guide to FSSAI Licence & BIS (IS 14543:2024) for Water Plants',
      html: `
        <p>Launching a Packaged Drinking Water plant in India requires an <strong>FSSAI</strong> manufacturing licence and compliance with <strong>IS 14543:2024</strong> quality benchmarks, with BIS certification support where applicable.</p>
        <h4>1. In-House QC vs. External NABL Laboratory Testing</h4>
        <ul>
          <li><strong>In-House Quality-Control Laboratory:</strong> Chemical &amp; microbiological testing rooms with laminar air flow, autoclave, incubator, TDS/pH meters, and calibrated glassware for daily batch monitoring.</li>
          <li><strong>External NABL-Accredited Lab Testing:</strong> Periodic source-water and finished-product testing through an FSSAI-notified NABL-accredited laboratory as per FSSAI's testing scheme.</li>
        </ul>
        <h4>2. Plant &amp; Machinery Hygiene</h4>
        <ul>
          <li>Food-grade <strong>SS304/SS316</strong> RO purification skids and storage tanks.</li>
          <li>Automatic rotary Rinsing-Filling-Capping (RFC) machine with no-bottle no-fill protection.</li>
        </ul>
        <p>Lalita Projects supplies the complete in-house QC lab setup, trains your chemist, and assists with FSSAI, BIS (where applicable), and Pollution Board documentation.</p>
      `,
    },
    'capacity-guide': {
      category: 'Plant Planning',
      title: '24 BPM vs 60 BPM vs 120 BPM: Choosing the Right Bottling Capacity',
      html: `
        <p>Selecting the right Bottles Per Minute (BPM) speed ensures healthy unit economics without over-investing on day one.</p>
        <h4>Starter Line: 2,000 LPH RO + 24–30 BPM RFC</h4>
        <ul>
          <li>Ideal for district-level distribution and new entrepreneurs.</li>
          <li>Supports 200ml, 500ml, 1L, and 2L PET bottles alongside a 20L jar filling line.</li>
        </ul>
        <h4>Mid-Scale &amp; High-Speed: 4,000–6,000 LPH RO + 60–120 BPM RFC</h4>
        <ul>
          <li>Best suited for multi-district retail networks, institutional supply, and high-margin BOPP-labelled brands.</li>
          <li>Pairs seamlessly with automatic PET blow moulding and automatic shrink wrapping tunnels.</li>
        </ul>
      `,
    },
    'purification-guide': {
      category: 'Engineering & Quality',
      title: 'Inside a Modern RO + UV + Ozone Purification Line for Bottled Water',
      html: `
        <p>Consistent taste and long shelf life depend on properly staged water treatment tailored to your raw borewell or municipal water analysis.</p>
        <h4>Multi-Stage Treatment Flow</h4>
        <ul>
          <li><strong>Pre-Treatment:</strong> Sand filter, activated carbon filter, and micron cartridge filtration to protect RO membranes.</li>
          <li><strong>High-Recovery RO Skid:</strong> SS304/SS316 frame with semi-permeable membranes removing dissolved salts, bacteria, and viruses.</li>
          <li><strong>Mineral Dosing, UV &amp; Ozonation:</strong> Balanced TDS/mineralisation followed by UV sterilisation and ozone disinfection prior to rotary RFC bottling.</li>
        </ul>
      `,
    },
    'licences-india': {
      category: 'FSSAI & Compliance',
      title: 'What Licences Do You Need to Start a Mineral Water Plant in India?',
      html: `
        <p>Launching a packaged drinking water plant in India requires proper regulatory licences and water-quality testing before commercial dispatch.</p>
        <h4>Essential Approvals Checklist</h4>
        <ul>
          <li><strong>FSSAI Manufacturing Licence &amp; Testing:</strong> Mandatory food safety licence for packaged drinking water, including periodic source-water and product testing at an FSSAI-notified NABL-accredited laboratory.</li>
          <li><strong>BIS Certification (IS 14543:2024), Where Applicable:</strong> Supported by an in-house chemical &amp; microbiological quality-control laboratory and trained chemist.</li>
          <li><strong>State Pollution Control Board NOC &amp; CGWA Approval:</strong> Environmental and groundwater extraction clearance where applicable.</li>
        </ul>
        <p>Lalita Projects provides in-house QC laboratory setup, chemist training, and documentation guidance to help you navigate approvals smoothly.</p>
      `,
    },
    'high-capacity-profit': {
      category: 'Production Efficiency',
      title: 'How a High-Capacity Mineral Water Plant Can Lower Production Costs',
      html: `
        <p>In the bottled water industry, unit economics improve significantly as line speed and automation increase.</p>
        <h4>Why Higher BPM Lines Reduce Cost Per Bottle</h4>
        <ul>
          <li><strong>Manpower Optimisation:</strong> Automatic rotary RFC (60–300+ BPM standard; custom lines up to 600 BPM), BOPP labelling, and shrink wrapping require far fewer operators per 1,000 cases.</li>
          <li><strong>Lower Power &amp; Water Wastage:</strong> High-recovery RO skids and energy-efficient infrared preform heaters reduce utility cost per litre.</li>
        </ul>
      `,
    },
    'setup-cost-india': {
      category: 'Investment Planning',
      title: 'Mineral Water Plant Setup Cost in India: Factors That Affect Your Investment',
      html: `
        <p>Your total project investment depends on capacity, automation level, bottle formats, and site infrastructure.</p>
        <h4>Key Cost Drivers</h4>
        <ul>
          <li><strong>Plant Capacity:</strong> Starter 2,000 LPH (24 BPM) setups vs. mid-scale 60 BPM or industrial 120–300+ BPM lines (custom up to 600 BPM).</li>
          <li><strong>Machinery Scope:</strong> RO purification, RFC filler, PET blowing with compressor &amp; chiller, BOPP labeller, shrink wrapper, and in-house QC lab equipment.</li>
          <li><strong>Civil &amp; Utilities:</strong> Covered shed area, 3-phase power connection, and raw water source treatment.</li>
        </ul>
      `,
    },
    'beyond-ro': {
      category: 'Water Engineering',
      title: 'Beyond RO: What Really Happens Inside a Modern Mineral Water Plant?',
      html: `
        <p>While Reverse Osmosis is the core purification step, a complete IS 14543:2024 plant relies on multiple coordinated stages.</p>
        <h4>End-to-End Process</h4>
        <ul>
          <li>Raw water storage, sand &amp; activated carbon filtration, and micron polishing.</li>
          <li>High-recovery SS304/SS316 RO membrane filtration and controlled mineral dosing.</li>
          <li>UV sterilisation, ozonation, and hygienic no-contact rotary Rinsing-Filling-Capping.</li>
        </ul>
      `,
    },
    'trusted-manufacturer': {
      category: 'Turnkey Setup',
      title: 'How a Trusted Manufacturer Simplifies Your Packaged Drinking Water Factory Setup',
      html: `
        <p>Working with a single turnkey manufacturer eliminates vendor coordination delays and compatibility issues.</p>
        <h4>The Turnkey Advantage</h4>
        <ul>
          <li>Raw water testing, site survey, and custom CAD plant layout from day one.</li>
          <li>In-house SS304/SS316 fabrication, installation, QC lab setup, and free operator training in 45–90 days.</li>
        </ul>
      `,
    },
    'increase-profitability': {
      category: 'Business Growth',
      title: 'How to Increase Profitability in a Packaged Drinking Water Manufacturing Business',
      html: `
        <p>Sustained margins come from controlling operational losses and maximising line uptime.</p>
        <h4>Proven Margin Boosters</h4>
        <ul>
          <li>Produce your own PET bottles in-house with energy-efficient stretch blow moulding.</li>
          <li>Use automated BOPP wrap-around labelling and shrink bundling for retail readiness.</li>
          <li>Follow preventive Annual Maintenance Contracts (AMC) to avoid peak-season downtime.</li>
        </ul>
      `,
    },
  };

  const openModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    if (!mobileDrawer?.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
    if (modalEl === videoModal) {
      if (youtubePlayer) {
        youtubePlayer.removeAttribute('src');
        youtubePlayer.hidden = true;
      }
      if (videoPlayer) {
        videoPlayer.pause();
        videoPlayer.removeAttribute('src');
        videoPlayer.load();
        videoPlayer.hidden = false;
      }
    }
  };

  document.querySelectorAll('.video-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!videoModal) return;
      const ytId = btn.getAttribute('data-youtube-id') || '';
      const src = btn.getAttribute('data-video-src') || '';
      const poster = btn.getAttribute('data-video-poster') || '';

      if (ytId && youtubePlayer) {
        if (videoPlayer) videoPlayer.hidden = true;
        youtubePlayer.hidden = false;
        youtubePlayer.removeAttribute('src');
        openModal(videoModal);
        const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(ytId)}?autoplay=1&controls=1&playsinline=1&rel=0&fs=1`;
        requestAnimationFrame(() => {
          if (videoModal.classList.contains('is-open')) {
            youtubePlayer.src = embedUrl;
          }
        });
      } else if (videoPlayer) {
        if (youtubePlayer) youtubePlayer.hidden = true;
        videoPlayer.hidden = false;
        videoPlayer.controls = true;
        videoPlayer.poster = poster;
        videoPlayer.src = src;
        openModal(videoModal);
        videoPlayer.play().catch(() => {});
      }
    });
  });

  document.querySelectorAll('.blog-read-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-blog-id');
      const article = id ? BLOG_ARTICLES[id] : null;
      if (!article || !blogModal) return;
      if (blogModalCategory) blogModalCategory.textContent = article.category;
      if (blogModalTitle) blogModalTitle.textContent = article.title;
      if (blogModalBody) blogModalBody.innerHTML = article.html;
      openModal(blogModal);
    });
  });

  blogModalCta?.addEventListener('click', () => closeModal(blogModal));

  document.querySelectorAll('[data-close-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-close-modal');
      if (targetId) closeModal(document.getElementById(targetId));
    });
  });

  galleryTiles.forEach((tile, idx) => {
    tile.addEventListener('click', () => {
      if (!galleryModal) return;
      showGallerySlide(idx);
      openModal(galleryModal);
    });
  });

  galleryPrev?.addEventListener('click', () => showGallerySlide(activeGalleryIndex - 1));
  galleryNext?.addEventListener('click', () => showGallerySlide(activeGalleryIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && galleryModal?.classList.contains('is-open')) {
      showGallerySlide(activeGalleryIndex - 1);
      return;
    }
    if (e.key === 'ArrowRight' && galleryModal?.classList.contains('is-open')) {
      showGallerySlide(activeGalleryIndex + 1);
      return;
    }
    if (e.key !== 'Escape') return;
    if (videoModal?.classList.contains('is-open')) closeModal(videoModal);
    if (blogModal?.classList.contains('is-open')) closeModal(blogModal);
    if (galleryModal?.classList.contains('is-open')) closeModal(galleryModal);
  });

  /* ------------------------------------------------------------------------
     9. Find Your Plant by Capacity Tabs
     ------------------------------------------------------------------------ */
  const capacitySection = document.getElementById('capacity-finder');
  if (capacitySection) {
    const capTabs = Array.from(capacitySection.querySelectorAll('.capacity-tab-btn'));
    const capPanels = Array.from(capacitySection.querySelectorAll('.capacity-tab-panel'));

    const activateCapacityTab = (tabBtn, moveFocus = false) => {
      const targetKey = tabBtn.getAttribute('data-capacity-tab');
      capTabs.forEach((btn) => {
        const isSelected = btn === tabBtn;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
        btn.setAttribute('tabindex', isSelected ? '0' : '-1');
      });
      capPanels.forEach((panel) => {
        const matches = panel.getAttribute('data-capacity-panel') === targetKey;
        panel.classList.toggle('is-active', matches);
        panel.hidden = !matches;
      });
      if (moveFocus) tabBtn.focus();
    };

    capTabs.forEach((btn, idx) => {
      btn.addEventListener('click', () => activateCapacityTab(btn));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activateCapacityTab(capTabs[(idx + 1) % capTabs.length], true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activateCapacityTab(capTabs[(idx - 1 + capTabs.length) % capTabs.length], true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          activateCapacityTab(capTabs[0], true);
        } else if (e.key === 'End') {
          e.preventDefault();
          activateCapacityTab(capTabs[capTabs.length - 1], true);
        }
      });
    });

    capacitySection.querySelectorAll('[data-capacity-select]').forEach((cta) => {
      cta.addEventListener('click', () => {
        const capValue = cta.getAttribute('data-capacity-select');
        const capacityInput = document.getElementById('projectCapacity');
        if (capacityInput && capValue) {
          capacityInput.value = capValue;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Client Reviews Stacked Card Switcher
     ------------------------------------------------------------------------ */
  const reviewsWrap = document.getElementById('reviewsCarousel');
  const reviewsTrack = document.getElementById('reviewsTrack');
  const reviewsPrev = document.getElementById('reviewsPrev');
  const reviewsNext = document.getElementById('reviewsNext');
  const reviewsCounter = document.getElementById('reviewsCounter');

  if (reviewsWrap && reviewsTrack) {
    const cards = Array.from(reviewsTrack.querySelectorAll('.review-feature-card'));
    let activeIdx = 0;
    let timer = null;

    const showReview = (idx) => {
      if (!cards.length) return;
      activeIdx = ((idx % cards.length) + cards.length) % cards.length;
      reviewsTrack.style.transform = `translate3d(-${activeIdx * 100}%, 0, 0)`;
      cards.forEach((card, i) => {
        card.classList.toggle('is-active', i === activeIdx);
      });
      if (reviewsCounter) {
        reviewsCounter.textContent = `${activeIdx + 1} / ${cards.length}`;
      }
    };

    const stopAutoplay = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();
      timer = setInterval(() => showReview(activeIdx + 1), 3500);
    };

    reviewsPrev?.addEventListener('click', () => showReview(activeIdx - 1));
    reviewsNext?.addEventListener('click', () => showReview(activeIdx + 1));
    reviewsWrap.addEventListener('mouseenter', stopAutoplay);
    reviewsWrap.addEventListener('mouseleave', startAutoplay);
    reviewsWrap.addEventListener('focusin', stopAutoplay);
    reviewsWrap.addEventListener('focusout', startAutoplay);

    showReview(0);
    startAutoplay();
  }

  /* ------------------------------------------------------------------------
     11. Certification Support Single-Line Auto Carousel
     ------------------------------------------------------------------------ */
  const certWrap = document.getElementById('certCarousel');
  const certTrack = document.getElementById('certTrack');
  const certPrev = document.getElementById('certPrev');
  const certNext = document.getElementById('certNext');

  if (certWrap && certTrack) {
    const certCards = Array.from(certTrack.children);
    let certIndex = 0;
    let certTimer = null;

    const getCertCols = () => {
      if (window.innerWidth <= 600) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 4;
    };

    const updateCertCarousel = () => {
      const cols = getCertCols();
      const maxIdx = Math.max(0, certCards.length - cols);
      if (certIndex > maxIdx) certIndex = 0;
      certWrap.style.setProperty('--cert-cols', String(cols));

      const cardWidth = certCards[0]?.getBoundingClientRect().width || 0;
      const offset = certIndex * (cardWidth + 20);
      certTrack.style.transform = `translate3d(-${offset}px, 0, 0)`;
    };

    const goCert = (nextIdx) => {
      const cols = getCertCols();
      const steps = Math.max(1, certCards.length - cols + 1);
      certIndex = ((nextIdx % steps) + steps) % steps;
      updateCertCarousel();
    };

    const stopCertAuto = () => {
      if (certTimer) {
        clearInterval(certTimer);
        certTimer = null;
      }
    };

    const startCertAuto = () => {
      stopCertAuto();
      certTimer = setInterval(() => goCert(certIndex + 1), 3500);
    };

    certPrev?.addEventListener('click', () => goCert(certIndex - 1));
    certNext?.addEventListener('click', () => goCert(certIndex + 1));
    certWrap.addEventListener('mouseenter', stopCertAuto);
    certWrap.addEventListener('mouseleave', startCertAuto);
    certWrap.addEventListener('focusin', stopCertAuto);
    certWrap.addEventListener('focusout', startCertAuto);

    let certResizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(certResizeTimer);
      certResizeTimer = setTimeout(updateCertCarousel, 120);
    });

    updateCertCarousel();
    startCertAuto();
  }

  /* ------------------------------------------------------------------------
     12. Why Choose Us Carousel (4 / 2 / 1 Cards + Pagination Dots)
     ------------------------------------------------------------------------ */
  const whyCarousel = document.getElementById('whyCarousel');
  const whyTrack = document.getElementById('whyTrack');
  const whyDots = document.getElementById('whyDots');

  if (whyCarousel && whyTrack && whyDots) {
    const whyCards = Array.from(whyTrack.children);
    let whyIndex = 0;
    let whyTimer = null;
    let whyCols = 0;
    let touchStartX = 0;
    let touchDeltaX = 0;

    const getWhyCols = () => {
      if (window.innerWidth <= 767) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 4;
    };

    const syncWhyDots = (steps) => {
      const buttons = Array.from(whyDots.children);
      buttons.forEach((btn, idx) => {
        const active = idx === whyIndex;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      whyDots.hidden = steps <= 1;
    };

    const buildWhyDots = (steps) => {
      whyDots.innerHTML = '';
      for (let i = 0; i < steps; i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'why-dot';
        dot.setAttribute('aria-label', `Show Why Choose Us slide ${i + 1}`);
        dot.addEventListener('click', () => goWhy(i));
        whyDots.appendChild(dot);
      }
      syncWhyDots(steps);
    };

    const updateWhyCarousel = () => {
      const cols = getWhyCols();
      const steps = Math.max(1, whyCards.length - cols + 1);
      if (whyIndex >= steps) whyIndex = 0;

      whyCarousel.style.setProperty('--why-cols', String(cols));
      if (cols !== whyCols) {
        whyCols = cols;
        buildWhyDots(steps);
      } else {
        syncWhyDots(steps);
      }

      const cardWidth = whyCards[0]?.getBoundingClientRect().width || 0;
      const trackStyles = window.getComputedStyle(whyTrack);
      const gap = parseFloat(trackStyles.columnGap || trackStyles.gap || '16') || 16;
      const offset = whyIndex * (cardWidth + gap);
      whyTrack.style.transform = `translate3d(-${offset}px, 0, 0)`;
    };

    const goWhy = (nextIdx) => {
      const cols = getWhyCols();
      const steps = Math.max(1, whyCards.length - cols + 1);
      whyIndex = ((nextIdx % steps) + steps) % steps;
      updateWhyCarousel();
    };

    const stopWhyAuto = () => {
      if (whyTimer) {
        clearInterval(whyTimer);
        whyTimer = null;
      }
    };

    const startWhyAuto = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      stopWhyAuto();
      whyTimer = setInterval(() => goWhy(whyIndex + 1), 3500);
    };

    whyCarousel.addEventListener('mouseenter', stopWhyAuto);
    whyCarousel.addEventListener('mouseleave', startWhyAuto);
    whyCarousel.addEventListener('focusin', stopWhyAuto);
    whyCarousel.addEventListener('focusout', startWhyAuto);

    whyCarousel.addEventListener('touchstart', (e) => {
      stopWhyAuto();
      touchStartX = e.touches[0].clientX;
      touchDeltaX = 0;
    }, { passive: true });

    whyCarousel.addEventListener('touchmove', (e) => {
      touchDeltaX = e.touches[0].clientX - touchStartX;
    }, { passive: true });

    whyCarousel.addEventListener('touchend', () => {
      if (Math.abs(touchDeltaX) > 40) {
        goWhy(touchDeltaX < 0 ? whyIndex + 1 : whyIndex - 1);
      }
      touchDeltaX = 0;
      startWhyAuto();
    }, { passive: true });

    let whyResizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(whyResizeTimer);
      whyResizeTimer = setTimeout(updateWhyCarousel, 120);
    });

    updateWhyCarousel();
    startWhyAuto();
  }
});
