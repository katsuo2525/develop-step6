const $counter = document.getElementById("js-counter");

document.getElementById("js-button").addEventListener("click", () => {
  let currentCounter = parseInt($counter.textContent);
  $counter.textContent = currentCounter + 1;
});
