const contactForm = document.querySelector('.contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    subject: subjectInput.value.trim(),
    message: messageInput.value.trim()
  };

  try {
    const response = await fetch('/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (!response.ok) {
      alert(`ارسال ناموفق: ${result.message}`);
      return;
    }

    if (result.status === 'success') {
      alert('ایمیل با موفقیت ارسال شد ✅');
      nameInput.value = '';
      emailInput.value = '';
      subjectInput.value = '';
      messageInput.value = '';
    } else {
      alert('خطا: ' + result.message);
    }

  } catch (error) {
    console.error('Error sending email:', error);
    alert('خطای شبکه یا اتصال به سرور برقرار نیست ❌');
  }
});
