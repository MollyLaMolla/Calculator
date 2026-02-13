var calculationHistory = [];
var resultsHistory = [];
var historyList = $(".history-list li");
var lastCalculationResult = "";
var writingFromHistory = false;

function createNewHistoryBox(calculation, result) {
    var calculationResult = calculation + "=" + result;
    if (lastCalculationResult === calculationResult) {
        return;
    }
    $(".history-list").prepend("<li>" + calculationResult + "</li>");
    lastCalculationResult = calculationResult;
}

// Use event delegation to handle clicks on dynamically created li elements
$(".history-list").on("click", "li", function() {
    var historyItem = $(this).text();
    console.log(historyItem);
    var backCalculation = historyItem.split("=")[0];
    console.log(backCalculation);
    backCalculation = unPointTheNumber(backCalculation);
    console.log(backCalculation);
    backCalculation = backCalculation.split("");
    console.log(backCalculation);

    delaultScreenValue();
    addButtonSound();
    writingFromHistory = true;
    for (var i = 0; i <= backCalculation.length - 1; i++) {
        var buttonValue = backCalculation[i];
        console.log(buttonValue);
        simbolDetect(buttonValue);
        preLastSimbol();
        updateScreenValue(buttonValue);
    }
    writingFromHistory = false;
});

$(".btn-history").click(function() {
    $(".history-box").toggleClass("hidden");
});
