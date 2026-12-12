import { useEffect } from 'react';

const scriptURL = 'https://script.google.com/macros/s/AKfycbz95jTdrEb9u8DLhHKe6DY3tCSiI_wIuySZ10UOnlM9XWl1kaY0EtS94qlHLurbqvT6Fw/exec';

export function usePortfolioInteractions() {
  useEffect(() => {
    const menuButton = document.getElementById('menu-btn');
    const dropdownMenu = document.getElementById('dropdown-menu');
    const viewProjectsButton = document.getElementById('view-projects-btn');
    const cvButton = document.getElementById('cv-btn');
    const contactForm = document.querySelector('#contactForm form');
    const submitButton = document.getElementById('submit-btn');
    const darkSections = document.querySelectorAll('#services, #contact-section, #footer-section');
    const sections = document.querySelectorAll('#home, #about, #services, #works, #contact-section');
    const navLinks = document.querySelectorAll('#dropdown-menu a, .mobile-bottom-nav a');

    const closeDropdown = () => {
      dropdownMenu?.classList.remove('dropdown-visible');
      dropdownMenu?.classList.add('dropdown-hidden');
    };

    const toggleDropdown = (event) => {
      event.preventDefault();
      dropdownMenu?.classList.toggle('dropdown-hidden');
      dropdownMenu?.classList.toggle('dropdown-visible');
    };

    const handleDropdownLink = (event) => {
      event.preventDefault();
      const target = document.querySelector(event.currentTarget.getAttribute('href'));
      closeDropdown();
      target?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleViewProjects = () => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
    const handleCv = () => window.open('documents/Injamamul Hoq.pdf', '_blank');

    const handleSubmit = (event) => {
      event.preventDefault();
      if (!submitButton || !contactForm) return;
      submitButton.innerHTML = 'SENDING...';
      fetch(scriptURL, {
        method: 'POST',
        body: new FormData(contactForm),
        mode: 'no-cors',
      }).then(() => {
        submitButton.innerHTML = 'MESSAGE SENT!';
        submitButton.style.backgroundColor = '#fff';
        contactForm.reset();
        window.setTimeout(() => {
          submitButton.innerHTML = 'SUBMIT MESSAGE';
          submitButton.style.backgroundColor = '#c4ff00';
        }, 3000);
      }).catch((error) => {
        console.error('Error!', error.message);
        submitButton.innerHTML = 'ERROR. TRY AGAIN.';
      });
    };

    const handleScroll = () => {
      if (window.innerWidth > 768 && window.scrollY > 150 && menuButton && dropdownMenu) {
        menuButton.classList.add('floating-btn');
        dropdownMenu.classList.add('floating-dropdown');
        const buttonRect = menuButton.getBoundingClientRect();
        const buttonCenterY = buttonRect.top + buttonRect.height / 2;
        const isOverDark = [...darkSections].some((section) => {
          const rect = section.getBoundingClientRect();
          return buttonCenterY >= rect.top && buttonCenterY <= rect.bottom;
        });
        menuButton.classList.toggle('floating-btn-light', isOverDark);
        dropdownMenu.classList.toggle('floating-dropdown-light', isOverDark);
      } else if (menuButton && dropdownMenu) {
        menuButton.classList.remove('floating-btn', 'floating-btn-light');
        dropdownMenu.classList.remove('floating-dropdown', 'floating-dropdown-light');
        closeDropdown();
      }

      let currentSection = '';
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 200) currentSection = section.id;
      });
      navLinks.forEach((link) => link.classList.toggle('active-link', link.getAttribute('href') === `#${currentSection}`));
    };

    menuButton?.addEventListener('click', toggleDropdown);
    dropdownMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', handleDropdownLink));
    viewProjectsButton?.addEventListener('click', handleViewProjects);
    cvButton?.addEventListener('click', handleCv);
    contactForm?.addEventListener('submit', handleSubmit);
    window.addEventListener('scroll', handleScroll);

    return () => {
      menuButton?.removeEventListener('click', toggleDropdown);
      dropdownMenu?.querySelectorAll('a').forEach((link) => link.removeEventListener('click', handleDropdownLink));
      viewProjectsButton?.removeEventListener('click', handleViewProjects);
      cvButton?.removeEventListener('click', handleCv);
      contactForm?.removeEventListener('submit', handleSubmit);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
}
