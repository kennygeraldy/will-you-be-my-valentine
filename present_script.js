onload = () => {
  const audio = new Audio('song.mp4');
  audio.volume = 0.25;
  
  const startTime = 57;  
  const endTime = (1 * 60) + 24; 
  
  audio.currentTime = startTime;
  
  audio.addEventListener('timeupdate', () => {
      if (audio.currentTime >= endTime) {
          audio.pause();
          // Optional: loop back to start
          audio.currentTime = startTime;
          audio.play();
      }
  });
  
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