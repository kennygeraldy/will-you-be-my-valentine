onload = () => {
  const audio = new Audio('song.mp3');
  audio.volume = 0.25;
  
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    
    audio.play().catch(error => {
      console.log("Autoplay prevented:", error);
      document.body.addEventListener('click', () => {
        audio.play();
      }, { once: true });
    });
    
    clearTimeout(c);
  }, 1000);
};