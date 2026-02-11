//we learn how to use event delegation to add a click event listener to the ul element, which will toggle the "done" class on the clicked li element. This allows us to handle clicks on dynamically added list items without needing to add individual event listeners to each li element.
const list = document.querySelector("ul");

list.addEventListener(
  "click",
  (e) => {
    e.target.classList.toggle("done");
  },
  false,
);
