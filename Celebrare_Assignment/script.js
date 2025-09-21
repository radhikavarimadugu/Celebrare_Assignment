document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();  

  const name = e.target.name.value;      
  const email = e.target.email.value;    
  const message = e.target.message.value; 
  document.getElementById('formResponse').textContent =
    `Thank you, ${name}! We received your message: "${message}". We'll reply to ${email} soon.`;

  this.reset(); 
});
