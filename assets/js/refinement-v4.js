(() => {
  const mark = () => {
    document.querySelectorAll('.sec').forEach(section => {
      if (section.querySelector('form')) section.classList.add('olive-v4-form');
    });
  };

  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; mark(); });
  }).observe(document.body, { childList: true, subtree: true });
  mark();

  // WhatsApp RSVP Integration for 647-554-9194
  const setupRsvpWhatsApp = () => {
    const form = document.querySelector('#rsvpForm');
    if (!form || form.dataset.waInit) return;
    form.dataset.waInit = 'true';

    const cfg = (window.INVITATION_CONFIG && window.INVITATION_CONFIG.rsvp) || {};
    const waPhone = cfg.whatsapp || '16475549194';
    const waDisplay = cfg.whatsappFormatted || '+1 (647) 554-9194';

    // Enhance Send button with WhatsApp icon and clear label
    const sendBtn = form.querySelector('#rSend');
    if (sendBtn && !sendBtn.querySelector('.wa-icon')) {
      sendBtn.classList.add('rsvp-wa-btn');
      const waSvg = `<svg class="wa-icon" viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true" style="margin-right:8px;vertical-align:-3px;display:inline-block;"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c4.55 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.84a8.18 8.18 0 0 1-5.82 2.41h-.01c-1.42 0-2.82-.37-4.06-1.07l-.29-.17-3.02.79.81-2.94-.19-.3a8.196 8.196 0 0 1-1.25-4.32c0-4.54 3.69-8.24 8.24-8.24zm4.52 11.53c-.25-.13-1.47-.72-1.7-.81-.23-.09-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.25-1.48-1.39-1.73-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.47c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.21-.18-.46-.3z"/></svg>`;
      sendBtn.innerHTML = waSvg + `<span>${cfg.confirm || 'Send RSVP via WhatsApp'}</span>`;
    }

    // Add direct WhatsApp contact option below form
    if (!form.querySelector('.rsvp-wa-direct-wrap')) {
      const directWrap = document.createElement('div');
      directWrap.className = 'rsvp-wa-direct-wrap';
      directWrap.innerHTML = `
        <a href="https://wa.me/${waPhone}?text=${encodeURIComponent("Hello! I would like to RSVP for Parmis & Ahmad's Aghd Ceremony.")}" target="_blank" rel="noopener" class="rsvp-wa-direct-link">
          <svg class="wa-icon-sm" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" style="margin-right:5px;vertical-align:-2px;"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c4.55 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.84a8.18 8.18 0 0 1-5.82 2.41h-.01c-1.42 0-2.82-.37-4.06-1.07l-.29-.17-3.02.79.81-2.94-.19-.3a8.196 8.196 0 0 1-1.25-4.32c0-4.54 3.69-8.24 8.24-8.24z"/></svg>
          <span>Or message on WhatsApp: ${waDisplay}</span>
        </a>
      `;
      form.appendChild(directWrap);
    }

    // Capture submit event to validate and open WhatsApp with structured RSVP
    form.addEventListener('submit', (e) => {
      const nameInput = document.querySelector('#rName');
      const name = nameInput ? nameInput.value.trim() : '';
      const attInput = form.querySelector('input[name="att"]:checked');

      // Let built-in validation handle empty fields
      if (!name || !attInput) return;

      const isAttending = attInput.value === 'yes';
      const attText = isAttending ? 'Joyfully accepts (Attending)' : 'Regretfully declines (Unable to attend)';
      const guestsInput = document.querySelector('#rGuests');
      const guests = isAttending ? (guestsInput ? guestsInput.value || '1' : '1') : '';
      const noteInput = document.querySelector('#rNote');
      const note = noteInput ? noteInput.value.trim() : '';

      // Build structured, elegant WhatsApp message
      let msg = `🕊️ *RSVP: Aghd Ceremony of Parmis & Ahmad*\n\n`;
      msg += `👤 *Name:* ${name}\n`;
      msg += `✨ *Attendance:* ${attText}\n`;
      if (isAttending && guests) {
        msg += `👥 *Number of Guests:* ${guests}\n`;
      }
      if (note) {
        msg += `💌 *Message:* ${note}\n`;
      }

      const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`;

      // Open WhatsApp
      try {
        const waWin = window.open(waUrl, '_blank');
        if (!waWin || waWin.closed || typeof waWin.closed === 'undefined') {
          setTimeout(() => { window.location.href = waUrl; }, 300);
        }
      } catch (err) {
        window.location.href = waUrl;
      }

      // Add a backup direct button to the thank-you screen once rendered
      setTimeout(() => {
        const rsvpFrame = document.querySelector('#rsvp .frame');
        const thanksP = rsvpFrame?.querySelector('.thanks');
        if (thanksP && !rsvpFrame.querySelector('.rsvp-wa-backup')) {
          const backupBtn = document.createElement('a');
          backupBtn.className = 'btn rsvp-wa-backup';
          backupBtn.href = waUrl;
          backupBtn.target = '_blank';
          backupBtn.rel = 'noopener';
          backupBtn.innerHTML = `<span>💬 Open RSVP in WhatsApp</span>`;
          backupBtn.style.cssText = 'margin-top:1.2rem;display:inline-flex;align-items:center;gap:6px;padding:.65rem 1.2rem;font-size:.65rem;letter-spacing:.14em;';
          thanksP.insertAdjacentElement('afterend', backupBtn);
        }
      }, 50);
    }, true);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupRsvpWhatsApp);
  } else {
    setupRsvpWhatsApp();
  }
  new MutationObserver(setupRsvpWhatsApp).observe(document.body, { childList: true, subtree: true });
})();
