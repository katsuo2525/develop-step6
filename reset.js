(() => {
  const $counter = document.getElementById("js-counter");

  const clickHandler = () => {
    const reset = confirm("リセットしますか？");

    if (reset) {
      $counter.textContent = 0;
    }
  };

  document
    .getElementById("js-reset-button")
    .addEventListener("click", clickHandler);
})();
