document.addEventListener('DOMContentLoaded', function(){
  const phone = '573025921774'; // número de contacto (puedes cambiarlo)

  // asignar enlaces de WhatsApp para botones de producto
  document.querySelectorAll('.whatsapp-btn').forEach(btn => {
    const product = btn.dataset.product || '';
    const message = `Hola Joyería Aurora, deseo más información sobre ${product}`;
    btn.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    btn.target = '_blank';
  });

  // CTA generales
  document.querySelectorAll('.whatsapp-cta').forEach(el => {
    let msg = 'Hola Joyería Aurora, deseo más información sobre sus colecciones y disponibilidad.';
    if(el.id === 'about-cta') msg = 'Hola Joyería Aurora, quiero asesoría personalizada, por favor.';
    if(el.id === 'main-cta') msg = 'Hola Joyería Aurora, estoy interesado(a) en comprar. ¿Me asesoran?';
    el.href = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    el.target = '_blank';
  });

  // formulario de contacto -> abre WhatsApp con mensaje
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = (form.elements['name'].value || '').trim();
      const tel = (form.elements['phone'].value || '').trim();
      const message = (form.elements['message'].value || '').trim();
      let full = `Hola Joyería Aurora, soy ${name}. ${message}`;
      if(tel) full += ` Mi teléfono es ${tel}.`;
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(full)}`, '_blank');
    });
  }

  // smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = a.getAttribute('href');
      if(href.startsWith('#')){
        const id = href.slice(1);
        const el = document.getElementById(id);
        if(el){
          e.preventDefault();
          window.scrollTo({top: el.offsetTop - 70, behavior:'smooth'});
        }
      }
    });
  });

});
