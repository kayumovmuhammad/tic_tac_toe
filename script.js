const cellElements = document.querySelectorAll(".cell");
const logsElement = document.querySelector(".logs");

let moveCounts = 0;

const XSymbol = "X";
const OSymbol = "Ｏ";

function checkWinner() {
    for (let i = 0; i < 9; i += 3) {
        if (
            cellElements[i].textContent == cellElements[i + 1].textContent &&
            cellElements[i + 1].textContent == cellElements[i + 2].textContent
        ) {
            if (cellElements[i].textContent == XSymbol) {
                return XSymbol;
            } else if (cellElements[i].textContent == OSymbol) {
                return OSymbol;
            }
        }
    }
    for (let i = 0; i < 3; i++) {
        if (
            cellElements[i].textContent == cellElements[i + 3].textContent &&
            cellElements[i + 3].textContent == cellElements[i + 6].textContent
        ) {
            if (cellElements[i].textContent == XSymbol) {
                return XSymbol;
            } else if (cellElements[i].textContent == OSymbol) {
                return OSymbol;
            }
        }
    }

    if (
        cellElements[0].textContent == cellElements[4].textContent &&
        cellElements[4].textContent == cellElements[8].textContent
    ) {
        if (cellElements[0].textContent == XSymbol) {
            return XSymbol;
        } else if (cellElements[0].textContent == OSymbol) {
            return OSymbol;
        }
    }
    if (
        cellElements[2].textContent == cellElements[4].textContent &&
        cellElements[4].textContent == cellElements[6].textContent
    ) {
        if (cellElements[2].textContent == XSymbol) {
            return XSymbol;
        } else if (cellElements[2].textContent == OSymbol) {
            return OSymbol;
        }
    }
}

function winSomeone(winner) {
    logsElement.textContent = `Выиграл ${winner}`;
}

function removeClickEvent() {
    cellElements.forEach((cellElement) => {
        cellElement.removeEventListener("click", clickEvent);
    });
}
function clickEvent(event) {
    let element = event.currentTarget;

    if (element.textContent == "") {
        element.textContent = moveCounts++ % 2 ? OSymbol : XSymbol;

        let winner = checkWinner();

        if (winner == XSymbol) {
            winSomeone(XSymbol);
            removeClickEvent();
        } else if (winner == OSymbol) {
            winSomeone(OSymbol);
            removeClickEvent();
        }
    }
}

cellElements.forEach((element) => {
    element.addEventListener("click", clickEvent);
});
