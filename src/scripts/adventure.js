(() => {
  const lynx = document.querySelector(".adv-character-wrapper");

  if (!lynx) return;

  const toggleLynxPosition = () => {
    lynx.classList.toggle("move-left");
  };

  lynx.addEventListener("click", toggleLynxPosition);
})();
