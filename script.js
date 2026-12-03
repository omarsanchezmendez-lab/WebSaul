    // Menú móvil
    const menuToggle = document.querySelector('.menu-toggle');
    const siteNav = document.querySelector('#site-nav');

    menuToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });

    siteNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
      });
    });

    // Acordeón FAQ
    document.querySelectorAll('.faq button').forEach(button => {
      button.addEventListener('click', () => {
        const item = button.parentElement;
        const open = item.classList.toggle('open');
        button.setAttribute('aria-expanded', String(open));
      });
    });

    // Selección de tratamiento y aviso del formulario
    const appointmentBanner = document.querySelector('#form-announcement');
    const reasonSelect = document.querySelector('#reason');

    document.querySelectorAll('[data-appointment]').forEach(link => {
      link.addEventListener('click', () => {
        const treatment = link.dataset.treatment;
        if (treatment) reasonSelect.value = treatment;
        appointmentBanner.hidden = false;
      });
    });

    if (window.location.hash === '#agenda-cita') {
      appointmentBanner.hidden = false;
    }

    // Envío del formulario a WhatsApp
    const form = document.querySelector('#contact-form');

    form.addEventListener('submit', event => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = document.querySelector('#name').value.trim();
      const age = document.querySelector('#age').value;
      const reason = reasonSelect.value;
      const firstVisit = document.querySelector('#first-visit').value;
      const schedule = document.querySelector('#schedule').value;
      const notes = document.querySelector('#notes').value.trim() || 'Sin notas adicionales';

      const message = [
        'Hola, Dra. Noemi. Quiero agendar una cita:',
        `• Paciente: ${name} (${age})`,
        `• Servicio: ${reason}`,
        `• Tipo: ${firstVisit}`,
        `• Horario preferido: ${schedule}`,
        `• Notas: ${notes}`
      ].join('\n');

      const whatsappWindow = window.open(
        `https://wa.me/524775774600?text=${encodeURIComponent(message)}`,
        '_blank'
      );

      if (whatsappWindow) {
        whatsappWindow.opener = null;
        document.querySelector('#form-message').textContent = 'Abrimos WhatsApp con tu solicitud preparada.';
      } else {
        document.querySelector('#form-message').textContent = 'No se pudo abrir WhatsApp. Permite las ventanas emergentes o escríbenos al 477 577 46 00.';
      }
    });

    // Modales legales
    document.querySelectorAll('[data-dialog]').forEach(button => {
      button.addEventListener('click', () => {
        document.querySelector(`#${button.dataset.dialog}`).showModal();
      });
    });

    document.querySelectorAll('.legal-dialog').forEach(dialog => {
      dialog.querySelectorAll('.dialog-close, [data-close-dialog]').forEach(button => {
        button.addEventListener('click', () => dialog.close());
      });

      dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
      });
    });

    // Mostrar la promoción solo una vez por sesión del navegador
    const christmasPromo = document.querySelector('#christmas-promo');
    if (christmasPromo) {
      const closeChristmasPromo = () => {
        if (christmasPromo.open) christmasPromo.close();
      };

      christmasPromo.addEventListener('close', () => {
        sessionStorage.setItem('christmas-promo-dismissed', 'true');
      });
      christmasPromo.querySelector('.christmas-promo__close').addEventListener('click', closeChristmasPromo);
      christmasPromo.querySelector('.christmas-promo__cta').addEventListener('click', closeChristmasPromo);
      christmasPromo.addEventListener('click', event => {
        if (event.target === christmasPromo) closeChristmasPromo();
      });

      if (!sessionStorage.getItem('christmas-promo-dismissed')) {
        christmasPromo.showModal();
      }
    }

    // Animaciones al hacer scroll
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });

    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));