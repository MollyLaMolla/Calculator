function slicer(value) {
  var numZ = value.split("");
  var valueLength = numZ.length;
  var sliceOut = numZ.length % 3;
  var valueToPush = "";
  var slices = [];

  if (sliceOut === 0) {
    sliceOut = 3;
  }

  for (var i = 0; i <= sliceOut - 1; i++) {
    valueToPush += numZ[i];
    if (valueToPush.length === sliceOut) {
      slices.push(valueToPush);
      valueToPush = "";
    }
  }

  for (var i = sliceOut; i <= valueLength - 1; i++) {
    valueToPush += numZ[i];
    if (valueToPush.length === 3) {
      slices.push("." + valueToPush);
      valueToPush = "";
    }
  }

  return slices.toString().replace(/,/g, "");
}

function numberPicker(value) {
  var numberArray = value.split("");
  console.log(numberArray);
  var numbersSep = [];
  var numberToPush = "";

  for (var i = 0; i <= numberArray.length - 1; i++) {
    var number = numberArray[i];

    if (
      number == 0 ||
      number == 1 ||
      number == 2 ||
      number == 3 ||
      number == 4 ||
      number == 5 ||
      number == 6 ||
      number == 7 ||
      number == 8 ||
      number == 9
    ) {
      numberToPush += number;

      if (i === numberArray.length - 1) {
        numbersSep.push(numberToPush);
      }
    }

    if (
      number === "+" ||
      number === "-" ||
      number === "*" ||
      number === "/" ||
      number === "(" ||
      number === ")" ||
      number === "," ||
      number === "e"
    ) {
      if (numberToPush !== "") {
        numbersSep.push(numberToPush);
      }

      numbersSep.push(number);
      numberToPush = "";
    }
  }

  console.log(numbersSep);

  return pointer(numbersSep);
}

function pointer(numbersSep) {
  var PointedArray = [];
  var isItPointed = false;
  for (var i = 0; i <= numbersSep.length - 1; i++) {
    var number = numbersSep[i];

    if (
      number !== "," &&
      number !== "+" &&
      number !== "-" &&
      number !== "*" &&
      number !== "/" &&
      number !== "(" &&
      number !== ")"
    ) {
      if (!isItPointed) {
        if (number.length > 3) {
          PointedArray.push(slicer(number));
        } else {
          PointedArray.push(number);
        }
      }
      if (isItPointed) {
        PointedArray.push(number);
      }
    }
    if (number === ",") {
      PointedArray.push(number);
      isItPointed = true;
    }
    if (
      number === "+" ||
      number === "-" ||
      number === "*" ||
      number === "/" ||
      number === "(" ||
      number === ")"
    ) {
      PointedArray.push(number);
      isItPointed = false;
    }
  }

  console.log(PointedArray);
  return backToString(PointedArray);
}

function backToString(PointedArray) {
  var numPointed = "";

  for (var i = 0; i <= PointedArray.length - 1; i++) {
    numPointed += PointedArray[i];
  }

  return numPointed;
}

function pointTheNumber(num) {
  console.log(num);
  return numberPicker(num);
}

function unPointTheNumber(value) {
  var numberArray = value.split("");
  var numbersSep = "";

  for (var i = 0; i <= numberArray.length - 1; i++) {
    var number = numberArray[i];
    if (number !== ".") {
      numbersSep += number;
    }
  }

  console.log(numbersSep);

  return numbersSep;
}

function fromPointToComma(value) {
  var numberArray = value.split("");
  var numbersSep = "";

  for (var i = 0; i <= numberArray.length - 1; i++) {
    var number = numberArray[i];
    if (number !== ".") {
      numbersSep += number;
    }
    if (number === ".") {
      numbersSep += ",";
    }
  }

  console.log(numbersSep);
  return numbersSep;
}
