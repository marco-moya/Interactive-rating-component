const d = document,
  $form = d.getElementById("ratingForm"),
  $rating = d.getElementById("rating"),
  $thankyou = d.getElementById("thankyou"),
  $btnSumit = d.getElementById("btn-sumit"),
  $selectedRating = d.getElementById("selected-rating"),
  inputsRadio = d.querySelectorAll(".rating__input");
let selectedValue = "";
  
inputsRadio.forEach(element => {
  element.addEventListener("click", (e) => {
    selectedValue = e.target.value;
  });
});

$form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (selectedValue === "") {
    return alert("Please select a rating before submitting.");
  }
  $selectedRating.textContent = selectedValue;
  $rating.classList.add("hidden");
  $thankyou.classList.remove("hidden");
});