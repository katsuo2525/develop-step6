(() => {
  const $counter = document.getElementById("js-counter");

  const clickHandler = (e) => {
    const $targetButton = e.currentTarget;
    let currentCount = parseInt($counter.textContent);
    let nextCount = currentCount;

    if ($targetButton.textContent === "+") {
      nextCount = currentCount + 1;
    } else if ($targetButton.textContent === "-") {
      nextCount = currentCount - 1;
    } else if ($targetButton.textContent === "+10") {
      nextCount = currentCount + 10;
    }

    $counter.textContent = nextCount;

    if (currentCount < 100 && nextCount >= 100) {
      alert("100に到達しました");
    }
  };

  for (
    let index = 0;
    index < document.getElementsByClassName("js-button").length;
    index++
  ) {
    document
      .getElementsByClassName("js-button")
      [index].addEventListener("click", (e) => clickHandler(e));
  }
})();
