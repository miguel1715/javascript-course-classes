function generateElement() {
  const randomInt = Math.floor(Math.random() * 100) + 1;
  return randomInt;
}

function generateArray() {
  const newArray = [];

  for (let i = 0; i < 5; i++) {
    const newInt = generateElement();

    newArray.push(newInt);
  }
  return newArray;
}

function generateContainer() {
  return document.createElement("div");
}

function fillArrContainer(htmlElem, arr) {
  for (const element of arr) {
    const newSpan = document.createElement("span");
    newSpan.textContent = element;

    htmlElem.appendChild(newSpan);
  }
}

function isOrdered(n1, n2) {
  return n1 <= n2;
}

function swapElements(arr, index) {
  if (!isOrdered(arr[index], arr[index + 1])) {
    const temp = arr[index];

    arr[index] = arr[index + 1];
    arr[index + 1] = temp;
    return true;
  } else {
    return false;
  }
}

function highlightCurrentEls(htmlElem, index) {
  htmlElem.children[index].style.border = "3px dashed red";
  htmlElem.children[index + 1].style.border = "3px dashed red";
}

const arrayContainer = document.getElementById("array-container");
const generateBtn = document.getElementById("generate-btn");
const startingArray = generateContainer();

generateBtn.addEventListener("click", () => {
  arrayContainer.innerHTML = "";

  startingArray.id = "starting-array";

  startingArray.innerHTML = "";

  fillArrContainer(startingArray, generateArray());

  arrayContainer.appendChild(startingArray);
});

const sortBtn = document.getElementById("sort-btn");

sortBtn.addEventListener("click", () => {
  const arrFromDiv = Array.from(startingArray.children).map((div) =>
    Number(div.textContent),
  );

  arrayContainer.innerHTML = "";
  arrayContainer.appendChild(startingArray);

  const copies = [];
  let holding;

  highlightCurrentEls(startingArray, 0);

  do {
    holding = false;

    for (let i = 0; i < arrFromDiv.length - 1; i++) {
      if (swapElements(arrFromDiv, i)) {
        holding = true;
      }

      let nextIndex;

      if (i < arrFromDiv.length - 2) {
        nextIndex = i + 1;
      } else {
        nextIndex = holding ? 0 : null;
      }

      copies.push({
        values: [...arrFromDiv],
        index: nextIndex,
      });
    }
  } while (holding);

  for (const element of copies) {
    const copyDiv = generateContainer();
    fillArrContainer(copyDiv, element.values);

    if (element.index === null) {
      copyDiv.style.border = "3px solid green";
    } else {
      highlightCurrentEls(copyDiv, element.index);
    }

    arrayContainer.appendChild(copyDiv);
  }
});
