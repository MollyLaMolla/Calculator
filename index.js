var CalculatorScreen = $("#calculator");
var prelastSimbolValue = "";
var result = "";
var screenPointedResult = "";
var calculation = "";
var screenCalculation = "";
var defaultCalc = true;
var lastIsSimbol = false;
var lastIsNumber = false;
var lastIsPoint = false;
var lastIsParenthesisOpen = false;
var lastIsParenthesisClose = false;
var preLastIsSimbol = false;
var preLastIsNumber = false;
var preLastIsPoint = false;
var preLastIsParenthesisOpen = false;
var preLastIsParenthesisClose = false;
var canPreview = false;

var calculationIsPointed = false;
var parentesisOpened = 0;
var parentesisCloseed = 0;
var numOfChars = 0;

const pxIncrease = 14;
const maxNumOfChars = 19;
const simbols = ["+", "-", "*", "/"];
const numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
var screenValue = [];
var calculationValue = [];
var integerNumbers = 0;
var screenDefaultWidth = CalculatorScreen.width();

function delaultScreenValue() {
  CalculatorScreen.val("0");
  prelastSimbolValue = "";
  result = "";
  screenPointedResult = "";
  calculation = "";
  screenCalculation = "";
  parentesisOpened = 0;
  parentesisCloseed = 0;
  defaultCalc = true;
  numOfChars = 0;
  lastIsSimbol = false;
  lastIsNumber = false;
  lastIsPoint = false;
  lastIsParenthesisOpen = false;
  lastIsParenthesisClose = false;
  preLastIsSimbol = false;
  preLastIsNumber = false;
  preLastIsPoint = false;
  preLastIsParenthesisOpen = false;
  preLastIsParenthesisClose = false;
  calculationIsPointed = false;
  canPreview = false;
  resetInputWidth();
}

function scrollToEnd() {
  var calculatorElement = $(".screen-box")[0];
  calculatorElement.scrollLeft = calculatorElement.scrollWidth;
}

function increaseInputWidth() {
  var calculatorElement = $(".screen-box")[0];
  var scrollWidth = calculatorElement.scrollWidth;
  var actualWidth = CalculatorScreen.width();
  var newWidth = actualWidth + pxIncrease;
  CalculatorScreen.css("min-width", newWidth + "px");
  calculatorElement.scrollLeft = scrollWidth;
}

function decreaseInputWidth() {
  var calculatorElement = $(".screen-box")[0];
  var scrollWidth = calculatorElement.scrollWidth;
  var actualWidth = CalculatorScreen.width();
  var newWidth = actualWidth - pxIncrease;
  CalculatorScreen.css("min-width", newWidth + "px");
  calculatorElement.scrollLeft = scrollWidth;
}

function resetInputWidth() {
  CalculatorScreen.css("min-width", "calc(100% - 24px)");
}

function resultPreview() {
  var screenValue = calculation;
  try {
    var preEval = eval(screenValue);
    if (
      preEval === undefined ||
      preEval === null ||
      preEval === Infinity ||
      preEval === -Infinity
    ) {
      $(".result-preview").text("Result: ?");
      return;
    }
    var preResult = (Math.round(preEval * 10000000) / 10000000).toString();
    result = fromPointToComma(preResult);
    screenPointedResult = pointTheNumber(result);
    $(".result-preview").text("Result: " + screenPointedResult);
  } catch (e) {
    $(".result-preview").text("Result: ?");
  }
}

function updateScreenValue(buttonValue) {
  if (
    !defaultCalc &&
    buttonValue !== "=" &&
    buttonValue !== "C" &&
    buttonValue !== "Canc" &&
    buttonValue !== "(" &&
    buttonValue !== ")"
  ) {
    if (preLastIsSimbol) {
      if (lastIsNumber) {
        addValueToScreen(buttonValue);
      }
      if (lastIsSimbol) {
        removeLastChar();
        addValueToScreen(buttonValue);
      }
      calculationIsPointed = false;
    }

    if (preLastIsNumber) {
      addValueToScreen(buttonValue);
    }

    if (preLastIsPoint) {
      if (lastIsNumber) {
        addValueToScreen(buttonValue);
        calculationIsPointed = true;
      }
      if (lastIsSimbol) {
        removeLastChar();
        addValueToScreen(buttonValue);
        calculationIsPointed = false;
      }
    }

    if (preLastIsParenthesisOpen) {
      if (lastIsNumber) {
        addValueToScreen(buttonValue);
      }
      if (buttonValue === "-") {
        addValueToScreen(buttonValue);
      }
    }

    if (preLastIsParenthesisClose) {
      if (lastIsSimbol) {
        addValueToScreen(buttonValue);
      }
    }
  }

  if (defaultCalc && buttonValue === "-") {
    if (!preLastIsSimbol) {
      addValueToScreen(buttonValue);
    }
  }

  if (defaultCalc && lastIsNumber) {
    addValueToScreen(buttonValue);
    defaultCalc = false;
  }

  if (
    defaultCalc &&
    prelastSimbolValue === "-" &&
    (buttonValue === "C" || buttonValue === "+" || buttonValue === "Canc")
  ) {
    delaultScreenValue();
  }

  if (!defaultCalc && buttonValue === "Canc") {
    if (preLastIsPoint) {
      calculationIsPointed = false;
    }

    if (preLastIsParenthesisClose) {
      parentesisCloseed--;
      preLastIsParenthesisClose = false;
    }

    if (preLastIsParenthesisOpen) {
      parentesisOpened--;
      preLastIsParenthesisOpen = false;
    }
    removeLastChar();
  }

  if (!defaultCalc && buttonValue === "=") {
    calculateResult();
  }

  if (!defaultCalc && buttonValue === "C") {
    delaultScreenValue();
  }

  if (buttonValue === "(") {
    if (!defaultCalc) {
      if (preLastIsSimbol) {
        addValueToScreen(buttonValue);
        calculationIsPointed = false;
        parentesisOpened++;
      }

      if (preLastIsNumber) {
        addValueToScreen("*");
        addValueToScreen(buttonValue);
        calculationIsPointed = false;
        parentesisOpened++;
      }

      if (preLastIsParenthesisOpen) {
        addValueToScreen(buttonValue);
        calculationIsPointed = false;
        parentesisOpened++;
      }
    }

    if (defaultCalc) {
      defaultCalc = false;
      addValueToScreen(buttonValue);
      parentesisOpened++;
    }
  }

  if (buttonValue === ")" && (preLastIsNumber || preLastIsParenthesisClose)) {
    if (parentesisOpened > parentesisCloseed) {
      addValueToScreen(buttonValue);
      parentesisCloseed++;
    }
  }

  whatisTheLastChar();

  if (parentesisCloseed === parentesisOpened && lastIsParenthesisClose) {
    canPreview = true;
  }

  if (canPreview && parentesisOpened === parentesisCloseed) {
    resultPreview();
  }

  if (!canPreview) {
    $(".result-preview").text("Result: ?");
  }
}

function addButtonSound() {
  var audio = new Audio("mech-keyboard.mp3");
  audio.play();
}

function calculateResult() {
  try {
    result = eval(calculation);

    var round = isTheNumberRound(result);
    calculationIsPointed = !round;

    var rounded = (Math.round(result * 10000000) / 10000000).toString();
    var resultWithComma = fromPointToComma(rounded);
    screenPointedResult = pointTheNumber(resultWithComma);

    numOfChars = screenPointedResult.length;

    if (numOfChars < maxNumOfChars) {
      resetInputWidth();
    }

    calculationHistory.push(screenCalculation);
    resultsHistory.push(screenPointedResult);
    createNewHistoryBox(CalculatorScreen.val(), screenPointedResult);
    CalculatorScreen.val(screenPointedResult);
    calculation = rounded; // keep dot-decimal in calculation
    screenCalculation = unPointTheNumber(screenPointedResult);
    canPreview = false;
    console.log(calculationHistory);
    console.log(resultsHistory);
    console.log(screenCalculation);
    console.log(calculation);
  } catch (e) {
    // invalid expression: do not change state, just ignore
  }
}

function isTheNumberRound(value) {
  var isRound = value % 1 === 0;
  return isRound;
}

function removeLastChar() {
  if (screenCalculation.length === 1 || screenCalculation.length === 0) {
    delaultScreenValue();
  } else {
    screenCalculation = screenCalculation.substring(
      0,
      screenCalculation.length - 1
    );
    calculation = calculation.substring(0, calculation.length - 1);
    var pointedScreen = pointTheNumber(screenCalculation);
    CalculatorScreen.val(pointedScreen);
    numOfChars--;

    whatisTheLastChar();

    if (numOfChars > maxNumOfChars) {
      decreaseInputWidth();
    }

    if (numOfChars <= maxNumOfChars) {
      resetInputWidth();
    }
  }
}

function whatisTheLastChar() {
  var screenValue = screenCalculation;
  var lastChar = screenValue.charAt(screenValue.length - 1);

  simbolDetect(lastChar);
}

function addValueToScreen(buttonValue) {
  if (buttonValue === "," && calculationIsPointed) {
    return;
  }

  if (CalculatorScreen.val() === "0") {
    CalculatorScreen.val("");
  }

  if (
    numOfChars >= maxNumOfChars - 1 &&
    buttonValue !== "C" &&
    buttonValue !== "Canc" &&
    buttonValue !== "="
  ) {
    increaseInputWidth();
  }

  var realValue = buttonValue;

  if (buttonValue === ",") {
    realValue = ".";
  }
  console.log(lastIsPoint);
  calculation += realValue;

  screenCalculation += buttonValue;

  var pointedScreen = pointTheNumber(screenCalculation);
  CalculatorScreen.val(pointedScreen);

  console.log(pointedScreen);
  console.log(screenCalculation);
  console.log(calculation);
  numOfChars++;
}

function preLastSimbol() {
  var screenValue = screenCalculation;
  prelastSimbolValue = screenValue.charAt(screenValue.length - 1);

  if (simbols.includes(prelastSimbolValue)) {
    preLastIsSimbol = true;
    preLastIsNumber = false;
    preLastIsPoint = false;
    preLastIsParenthesisClose = false;
    preLastIsParenthesisOpen = false;
  }

  if (numbers.includes(prelastSimbolValue)) {
    preLastIsSimbol = false;
    preLastIsNumber = true;
    preLastIsPoint = false;
    preLastIsParenthesisClose = false;
    preLastIsParenthesisOpen = false;
  }

  if (prelastSimbolValue === ",") {
    preLastIsPoint = true;
    preLastIsNumber = false;
    preLastIsSimbol = false;
    preLastIsParenthesisClose = false;
    preLastIsParenthesisOpen = false;
  }

  if (prelastSimbolValue === "(") {
    preLastIsNumber = false;
    preLastIsSimbol = false;
    preLastIsPoint = false;
    preLastIsParenthesisClose = false;
    preLastIsParenthesisOpen = true;
  }

  if (prelastSimbolValue === ")") {
    preLastIsNumber = false;
    preLastIsSimbol = false;
    preLastIsPoint = false;
    preLastIsParenthesisClose = true;
    preLastIsParenthesisOpen = false;
  }
}

function simbolDetect(value) {
  if (!writingFromHistory) {
    addButtonSound();
  }

  if (simbols.includes(value)) {
    lastIsSimbol = true;
    lastIsNumber = false;
    lastIsPoint = false;
    lastIsParenthesisOpen = false;
    lastIsParenthesisClose = false;
    canPreview = false;
  }

  if (numbers.includes(value)) {
    lastIsSimbol = false;
    lastIsNumber = true;
    lastIsPoint = false;
    lastIsParenthesisOpen = false;
    lastIsParenthesisClose = false;
    canPreview = true;
  }

  if (value === "=") {
    lastIsSimbol = false;
    lastIsNumber = false;
    lastIsPoint = false;
    lastIsParenthesisOpen = false;
    lastIsParenthesisClose = false;
    canPreview = false;
  }

  if (value === "C") {
    lastIsSimbol = false;
    lastIsNumber = false;
    lastIsPoint = false;
    lastIsParenthesisOpen = false;
    lastIsParenthesisClose = false;
    canPreview = false;
  }

  if (value === "Canc") {
    lastIsSimbol = false;
    lastIsNumber = false;
    lastIsPoint = false;
    lastIsParenthesisOpen = false;
    lastIsParenthesisClose = false;
    canPreview = false;
  }

  if (value === ",") {
    lastIsSimbol = false;
    lastIsNumber = false;
    lastIsPoint = true;
    lastIsParenthesisOpen = false;
    lastIsParenthesisClose = false;
    canPreview = false;
  }

  if (value === "(") {
    lastIsSimbol = false;
    lastIsNumber = false;
    lastIsPoint = false;
    lastIsParenthesisOpen = true;
    lastIsParenthesisClose = false;
    canPreview = false;
  }

  if (value === ")") {
    lastIsSimbol = false;
    lastIsNumber = false;
    lastIsPoint = false;
    lastIsParenthesisOpen = false;
    lastIsParenthesisClose = true;
    canPreview = false;
  }
}

function buttonsActivator(buttonValue) {
  $("button").each(function () {
    if ($(this).text() === buttonValue) {
      $(this).addClass("active");
      setTimeout(() => {
        $(this).removeClass("active");
      }, 100);
    }
  });
}

$("button").click(function () {
  if ($(this).text() === ".") {
    var buttonValue = ",";
  }
  if ($(this).text() !== ".") {
    var buttonValue = $(this).text();
  }

  simbolDetect(buttonValue);
  preLastSimbol();
  updateScreenValue(buttonValue);
});

$("body").keydown(function (event) {
  var keyValue = event.key;

  if (simbols.includes(keyValue) || numbers.includes(keyValue)) {
    simbolDetect(keyValue);
    preLastSimbol();
    updateScreenValue(keyValue);
    buttonsActivator(keyValue);
  }

  if (keyValue === "Enter") {
    simbolDetect("=");
    preLastSimbol();
    updateScreenValue("=");
    buttonsActivator("=");
  }

  if (keyValue === "Escape") {
    simbolDetect("C");
    preLastSimbol();
    updateScreenValue("C");
    buttonsActivator("C");
  }

  if (keyValue === "Backspace") {
    simbolDetect("Canc");
    preLastSimbol();
    updateScreenValue("Canc");
    buttonsActivator("Canc");
  }

  if (keyValue === ",") {
    simbolDetect(",");
    preLastSimbol();
    updateScreenValue(",");
    buttonsActivator(",");
  }

  if (keyValue === "(") {
    simbolDetect("(");
    preLastSimbol();
    updateScreenValue("(");
    buttonsActivator("(");
  }

  if (keyValue === ")") {
    simbolDetect(")");
    preLastSimbol();
    updateScreenValue(")");
    buttonsActivator(")");
  }
  // Toggle history with H/h
  if (keyValue === "h" || keyValue === "H") {
    $(".history-box").toggleClass("hidden");
  }
});

delaultScreenValue();
