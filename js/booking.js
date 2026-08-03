/* ============================================
   JS/BOOKING.JS — Form Validation & Submission
   ============================================ */

(function () {
  const form = document.getElementById('bookingForm');
  const successEl = document.getElementById('bookingSuccess');
  const submitBtn = document.getElementById('submitBtn');

  if (!form) return;

  // Set minimum date to today
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // ── Validation rules ──
  const rules = {
    name: {
      el: () => document.getElementById('name'),
      errorEl: () => document.getElementById('nameError'),
      validate(value) {
        if (!value.trim()) return 'Vui lòng nhập họ và tên.';
        if (value.trim().length < 2) return 'Tên phải có ít nhất 2 ký tự.';
        return null;
      }
    },
    phone: {
      el: () => document.getElementById('phone'),
      errorEl: () => document.getElementById('phoneError'),
      validate(value) {
        if (!value.trim()) return 'Vui lòng nhập số điện thoại.';
        const cleaned = value.replace(/[\s.-]/g, '');
        if (!/^(0|\+84)[0-9]{9}$/.test(cleaned)) return 'Số điện thoại không hợp lệ (VD: 0901 234 567).';
        return null;
      }
    },
    date: {
      el: () => document.getElementById('date'),
      errorEl: () => document.getElementById('dateError'),
      validate(value) {
        if (!value) return 'Vui lòng chọn ngày.';
        const selected = new Date(value);
        const today = new Date(); today.setHours(0, 0, 0, 0);
        if (selected < today) return 'Vui lòng chọn ngày trong tương lai.';
        return null;
      }
    },
    time: {
      el: () => document.getElementById('time'),
      errorEl: () => document.getElementById('timeError'),
      validate(value) {
        if (!value) return 'Vui lòng chọn giờ.';
        return null;
      }
    }
  };

  // Show / clear field error
  function showError(fieldKey, message) {
    const { el, errorEl } = rules[fieldKey];
    const input = el();
    const errEl = errorEl();
    if (input) input.classList.toggle('error', !!message);
    if (errEl) errEl.textContent = message || '';
  }

  // Validate single field
  function validateField(fieldKey) {
    const { el, validate } = rules[fieldKey];
    const input = el();
    const error = validate(input ? input.value : '');
    showError(fieldKey, error);
    return !error;
  }

  // Validate all fields, return overall valid
  function validateAll() {
    let valid = true;
    Object.keys(rules).forEach(key => {
      if (!validateField(key)) valid = false;
    });
    return valid;
  }

  // Live validation on blur
  Object.keys(rules).forEach(key => {
    const input = rules[key].el();
    if (input) {
      input.addEventListener('blur', () => validateField(key));
      input.addEventListener('input', () => {
        // Clear error as user types
        if (input.classList.contains('error')) validateField(key);
      });
    }
  });

  // ── Form submission ──
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateAll()) return;

    // Collect form data
    const data = {
      name: document.getElementById('name').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      date: document.getElementById('date').value,
      time: document.getElementById('time').value,
      service: document.getElementById('service').value,
      note: document.getElementById('note').value.trim(),
    };

    // Loading state
    const originalText = submitBtn.textContent;
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Đang gửi...';
    submitBtn.disabled = true;

    try {
      // Simulate API call (replace with real fetch in production)
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Booking data:', data); // Replace with real API call

      // Show success
      form.hidden = true;
      successEl.hidden = false;
    } catch (err) {
      // Restore button on error
      console.error('Booking error:', err);
      submitBtn.classList.remove('loading');
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      alert('Có lỗi xảy ra. Vui lòng thử lại hoặc liên hệ trực tiếp qua điện thoại.');
    }

    // (Optional) Reset after delay
    // setTimeout(() => { form.reset(); form.hidden = false; successEl.hidden = true; }, 5000);
  });
})();