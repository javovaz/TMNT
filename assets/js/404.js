document.addEventListener('DOMContentLoaded', () => {
  const images = [
    { src: 'assets/images/404__DONNIE.gif', alt: 'Donnie 404', text: '¡Cowabunga! <br> ¡La página explotó! <br> Para resolverlo mejor volvamos al inicio.' },
    { src: 'assets/images/404__ABRIL.gif', alt: 'Abril 404', text: '¡Ups! la página que buscas no existe. <br> Estamos trabajando para que esté disponible. <br> ¡Regresa pronto!.' },
    { src: 'assets/images/404__BEBOP.gif', alt: 'Bebop y Rocksteady 404', text: '¡Woah! ¡La página que buscamos no está, dude! <br> ¡Es una locura total! <br> Volvamos a la home.' },
    { src: 'assets/images/404__SCHREDDER.gif', alt: 'Schredder 404', text: 'La página que buscas aún no existe en esta dimensión.<br> ¡Es mejor que regreses por donde viniste!.' }
  ]; 

  const randomIndex = Math.floor(Math.random() * images.length);
  const selectedImage = images[randomIndex];

  const headerContent = document.querySelector('.header-content');
  const h1Element = headerContent.querySelector('h1');
  const imgElement = document.createElement('img');
  
  imgElement.src = selectedImage.src;
  imgElement.alt = selectedImage.alt;
  headerContent.insertBefore(imgElement, h1Element);

  h1Element.innerHTML = selectedImage.text;
});