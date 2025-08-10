let pages = [
  {
    color: "plum",
  },
  {
    color: "lightskyblue",
  },
  {
    color: "darkcyan",
  },
  {
    color: "greenyellow",
  },
  {
    color: "lightgoldenrodyellow",
  },
];

function refresh() {
  for (let i = 0; i < 5; i++) {
    document.querySelectorAll(".pic")[i].style.backgroundColor = pages[i].color;
    document.querySelectorAll(".pic")[i].index = i;
    document.querySelectorAll(".pic")[i].addEventListener("click", beast);
  }
}
function beast() {
        console.log(this.index);

      if (this.index < document.querySelectorAll(".pic")[2].index) {
        const temp = pages.splice(0, this.index - document.querySelectorAll(".pic")[2].index + pages.length) //leftmost = 3 and rear = 4
        pages.push(...temp)
      } else if (this.index > document.querySelectorAll(".pic")[2].index) {
        const temp = pages.splice(0, this.index - document.querySelectorAll(".pic")[2].index) //leftmost = 2 and rear = 1
        pages.push(...temp)
      }
      refresh()
    }
refresh();
