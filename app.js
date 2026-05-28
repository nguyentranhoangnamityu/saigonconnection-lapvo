/* -------------------------------------------------------------
   SAIGON CONNECTION LẤP VÒ - INTERACTIVE JAVASCRIPT
   Handles sticky navs, mobile drawer, course pre-selections,
   real-time boarding-pass ticket reflection, client validation,
   lead capturing and native HTML5 dialog modal popups.
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. SELECT DOM ELEMENTS
  const mainHeader = document.getElementById('mainHeader');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  
  // Mobile Drawer Elements
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const mobileNavMenu = document.getElementById('mobileNavMenu');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const drawerCtaBtn = document.getElementById('drawerCtaBtn');

  // Course CTA Elements
  const courseCtaBtns = document.querySelectorAll('.course-cta-btn');
  const courseSelect = document.getElementById('courseSelect');

  // Form Inputs
  const checkInForm = document.getElementById('checkInForm');
  const parentNameInput = document.getElementById('parentName');
  const parentPhoneInput = document.getElementById('parentPhone');
  const childNameInput = document.getElementById('childName');
  const childAgeInput = document.getElementById('childAge');
  const notesInput = document.getElementById('notes');
  const submitFormBtn = document.getElementById('submitFormBtn');

  // Real-time Ticket Reflective Elements
  const liveTicket = document.getElementById('liveTicket');
  const ticketPassenger = document.getElementById('ticketPassenger');
  const ticketSponsor = document.getElementById('ticketSponsor');
  const ticketAge = document.getElementById('ticketAge');
  const ticketPhone = document.getElementById('ticketPhone');
  const ticketCourse = document.getElementById('ticketCourse');
  const ticketStatus = document.getElementById('ticketStatus');
  const ticketStubPassenger = document.getElementById('ticketStubPassenger');
  const ticketStubStatus = document.getElementById('ticketStubStatus');

  // Success Modal Dialog Elements
  const successModal = document.getElementById('successModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalPassengerName = document.getElementById('modalPassengerName');
  const modalParentName = document.getElementById('modalParentName');
  const modalPhone = document.getElementById('modalPhone');
  const modalPhoneNotice = document.getElementById('modalPhoneNotice');
  const modalAge = document.getElementById('modalAge');
  const modalCourse = document.getElementById('modalCourse');


  // 2. DYNAMIC HEADER SHRHINK ON SCROLL
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  });


  // 3. NAVBAR LINK HIGHLIGHT ON SCROLL (Intersection Observer)
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // triggers when section is in the middle of viewport
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update Desktop Menu active state
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));


  // 4. ACCESSIBLE MOBILE DRAWER NAV MENU
  function openMobileDrawer() {
    mobileNavMenu.classList.add('active');
    drawerOverlay.classList.add('active');
    menuToggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; // prevent scrolling behind menu
  }

  function closeMobileDrawer() {
    mobileNavMenu.classList.remove('active');
    drawerOverlay.classList.remove('active');
    menuToggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = ''; // restore scrolling
  }

  menuToggleBtn.addEventListener('click', openMobileDrawer);
  drawerCloseBtn.addEventListener('click', closeMobileDrawer);
  drawerOverlay.addEventListener('click', closeMobileDrawer);

  // Close drawer when any anchor link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileDrawer();
    });
  });
  
  drawerCtaBtn.addEventListener('click', () => {
    closeMobileDrawer();
  });


  // 5. COURSE PRE-SELECTION & CONVERSION ANCHORS
  courseCtaBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const courseValue = btn.getAttribute('data-course');
      if (courseValue && courseSelect) {
        courseSelect.value = courseValue;
        
        // Manually trigger the select change event to sync the ticket display
        const event = new Event('change');
        courseSelect.dispatchEvent(event);
        
        // Scroll to the registration desk
        document.getElementById('check-in').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // 6. REAL-TIME REFLECTIVE BOARDING PASS INPUT SYNC
  function capitalizeName(str) {
    return str.replace(/\b\w/g, c => c.toUpperCase());
  }

  // Sync Passenger (Child's Name)
  childNameInput.addEventListener('input', () => {
    const rawVal = childNameInput.value.trim();
    if (rawVal) {
      const name = capitalizeName(rawVal);
      ticketPassenger.textContent = name;
      ticketStubPassenger.textContent = name.length > 15 ? name.substring(0, 15) + '...' : name;
      
      // Upgrade Status to Check-In
      ticketStatus.textContent = 'CHECKING IN...';
      ticketStatus.style.backgroundColor = '#fcb900';
      ticketStatus.style.color = '#ffffff';
      ticketStubStatus.textContent = 'ĐANG IN VÉ';
      ticketStubStatus.className = 's-val text-gold font-weight-bold';
    } else {
      ticketPassenger.textContent = 'BÉ CHƯA NHẬP TÊN';
      ticketStubPassenger.textContent = '...';
      resetTicketStatus();
    }
  });

  // Sync Sponsor (Parent's Name)
  parentNameInput.addEventListener('input', () => {
    const rawVal = parentNameInput.value.trim();
    if (rawVal) {
      ticketSponsor.textContent = capitalizeName(rawVal);
    } else {
      ticketSponsor.textContent = 'CHƯA KHAI BÁO';
    }
  });

  // Sync Phone Number
  parentPhoneInput.addEventListener('input', () => {
    const rawVal = parentPhoneInput.value.trim();
    if (rawVal) {
      ticketPhone.textContent = rawVal;
    } else {
      ticketPhone.textContent = 'CHƯA NHẬP';
    }
  });

  // Sync Age
  childAgeInput.addEventListener('input', () => {
    const val = childAgeInput.value;
    if (val) {
      ticketAge.textContent = `${val} TUỔI`;
    } else {
      ticketAge.textContent = '--';
    }
  });

  // Sync Course (Flight Path)
  courseSelect.addEventListener('change', () => {
    const val = courseSelect.value;
    if (val) {
      let shortCode = 'CHẶNG BAY CHUẨN';
      if (val.includes('Eggs')) shortCode = 'EGGS - CHẶNG KHỞI ĐẦU';
      if (val.includes('Bird')) shortCode = 'BIRD - CAMBRIDGE PREP';
      if (val.includes('Smart')) shortCode = 'SMART BIRD - GIAO TIẾP';
      if (val.includes('IELTS')) shortCode = 'SUPER BIRD - IELTS PATH';
      
      ticketCourse.textContent = shortCode.toUpperCase();
    } else {
      ticketCourse.textContent = 'CHƯA CHỌN CHẶNG';
    }
  });

  function resetTicketStatus() {
    ticketStatus.textContent = 'PENDING CHECK-IN';
    ticketStatus.style.backgroundColor = 'rgba(0, 0, 0, 0.06)';
    ticketStatus.style.color = 'var(--color-text-muted)';
    ticketStubStatus.textContent = 'VÉ CHỜ';
    ticketStubStatus.className = 's-val text-accent font-weight-bold';
  }


  // 7. INPUT VALIDATION ERROR HANDLING
  function showInputError(inputEl, errorEl) {
    errorEl.classList.add('active');
    inputEl.style.borderColor = 'var(--color-error)';
  }

  function hideInputError(inputEl, errorEl) {
    errorEl.classList.remove('active');
    inputEl.style.borderColor = '';
  }

  // Validate single inputs on blur
  parentNameInput.addEventListener('blur', () => {
    const errorEl = document.getElementById('parentNameError');
    if (parentNameInput.value.trim().length < 2) {
      showInputError(parentNameInput, errorEl);
    } else {
      hideInputError(parentNameInput, errorEl);
    }
  });

  parentPhoneInput.addEventListener('blur', () => {
    const errorEl = document.getElementById('parentPhoneError');
    const phonePattern = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/;
    if (!phonePattern.test(parentPhoneInput.value.trim())) {
      showInputError(parentPhoneInput, errorEl);
    } else {
      hideInputError(parentPhoneInput, errorEl);
    }
  });

  childNameInput.addEventListener('blur', () => {
    const errorEl = document.getElementById('childNameError');
    if (childNameInput.value.trim().length < 2) {
      showInputError(childNameInput, errorEl);
    } else {
      hideInputError(childNameInput, errorEl);
    }
  });

  childAgeInput.addEventListener('blur', () => {
    const errorEl = document.getElementById('childAgeError');
    const age = parseInt(childAgeInput.value);
    if (!age || age < 2 || age > 18) {
      showInputError(childAgeInput, errorEl);
    } else {
      hideInputError(childAgeInput, errorEl);
    }
  });

  courseSelect.addEventListener('blur', () => {
    const errorEl = document.getElementById('courseSelectError');
    if (!courseSelect.value) {
      showInputError(courseSelect, errorEl);
    } else {
      hideInputError(courseSelect, errorEl);
    }
  });


  // 8. FORM SUBMISSION & LEAD SAVING
  checkInForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Trigger validation for all inputs before submitting
    let isFormValid = true;

    // Validate Parent Name
    if (parentNameInput.value.trim().length < 2) {
      showInputError(parentNameInput, document.getElementById('parentNameError'));
      isFormValid = false;
    }
    // Validate Phone
    const phonePattern = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/;
    if (!phonePattern.test(parentPhoneInput.value.trim())) {
      showInputError(parentPhoneInput, document.getElementById('parentPhoneError'));
      isFormValid = false;
    }
    // Validate Child Name
    if (childNameInput.value.trim().length < 2) {
      showInputError(childNameInput, document.getElementById('childNameError'));
      isFormValid = false;
    }
    // Validate Child Age
    const age = parseInt(childAgeInput.value);
    if (!age || age < 2 || age > 18) {
      showInputError(childAgeInput, document.getElementById('childAgeError'));
      isFormValid = false;
    }
    // Validate Course
    if (!courseSelect.value) {
      showInputError(courseSelect, document.getElementById('courseSelectError'));
      isFormValid = false;
    }

    if (!isFormValid) {
      // Scroll to the first error input
      const firstInvalidEl = checkInForm.querySelector('.error-msg.active');
      if (firstInvalidEl) {
        firstInvalidEl.previousElementSibling.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Capture Data
    const leadData = {
      id: 'SGC-LVO-' + Date.now(),
      parentName: capitalizeName(parentNameInput.value.trim()),
      parentPhone: parentPhoneInput.value.trim(),
      childName: capitalizeName(childNameInput.value.trim()),
      childAge: childAgeInput.value,
      course: courseSelect.value,
      notes: notesInput.value.trim(),
      timestamp: new Date().toISOString()
    };

    // Save Lead to LocalStorage (Mock Database)
    try {
      let existingLeads = JSON.parse(localStorage.getItem('saigon_connection_leads')) || [];
      existingLeads.push(leadData);
      localStorage.setItem('saigon_connection_leads', JSON.stringify(existingLeads));
      console.log('Lead captured successfully:', leadData);
    } catch (err) {
      console.error('Error saving lead to LocalStorage:', err);
    }

    // Enable Loading Spinner Simulation
    submitFormBtn.disabled = true;
    submitFormBtn.classList.add('loading');
    
    // Simulate secure flight boarding pass ticket printing
    setTimeout(() => {
      // Restore Button State
      submitFormBtn.disabled = false;
      submitFormBtn.classList.remove('loading');

      // Populate Success Modal Fields
      modalPassengerName.textContent = leadData.childName;
      modalParentName.textContent = leadData.parentName;
      modalPhone.textContent = leadData.parentPhone + ' (Zalo)';
      modalPhoneNotice.textContent = leadData.parentPhone;
      modalAge.textContent = leadData.childAge + ' Tuổi';
      modalCourse.textContent = leadData.course.toUpperCase();

      // Trigger native HTML5 modal dialog
      if (successModal) {
        successModal.showModal();
        const modalBody = successModal.querySelector('.modal-ticket-body');
        successModal.focus({ preventScroll: true });
        requestAnimationFrame(() => {
          successModal.scrollTop = 0;
          if (modalBody) {
            modalBody.scrollTop = 0;
          }
        });
      }

      // Mark the Landing Page Ticket Status as CONFIRMED / BOARDED (in Green)
      ticketStatus.textContent = 'BOARDED / CONFIRMED';
      ticketStatus.style.backgroundColor = 'var(--color-success)';
      ticketStatus.style.color = '#ffffff';
      ticketStubStatus.textContent = 'ĐÃ XÁC NHẬN';
      ticketStubStatus.className = 's-val text-green font-weight-bold';

      // Clear the Form inputs
      checkInForm.reset();
      
    }, 1500); // 1.5 seconds ticket printing animation delay
  });

  // Modal Dialog close callback
  if (modalCloseBtn && successModal) {
    modalCloseBtn.addEventListener('click', () => {
      successModal.close();
      // Reset page ticket displays
      ticketPassenger.textContent = 'BÉ CHƯA NHẬP TÊN';
      ticketSponsor.textContent = 'CHƯA KHAI BÁO';
      ticketPhone.textContent = 'CHƯA NHẬP';
      ticketAge.textContent = '--';
      ticketCourse.textContent = 'CHƯA CHỌN CHẶNG';
      resetTicketStatus();
    });
  }

});
