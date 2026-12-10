let environmentTitle = "The Wilderness";

let environmenentElements = ["wilderness symbol"]


let character = ["Shauna", "Natalie", "Lottie", "Taissa", "Misty"];
let count = 0;
let queenCount = 0;
let outputText = "";

$("#needy-button").click(function () {

  count = count + 1;

  console.log(count);
  console.log(character[queenCount]);

  outputText = "The Antler Queen is... " + character[queenCount] + ".";
  $("#output").html(outputText);

  if (character[queenCount] === "Shauna") {
    $("body").addClass("shauna-tint");
    $(".antlerqueen").attr("src", "images/shauna shipman.jpeg");
  } else {
    $("body").removeClass("shauna-tint");
    $(".antlerqueen").attr("src", "images/antlerqueen.jpg");
  }

  queenCount = queenCount + 1;

  if (queenCount >= 5) { queenCount = 0; }

});
$(".tree-symbol").mouseenter(function () {
  $("#secret-message").text("It doesn't want you to leave...");
});

$(".tree-symbol").mouseleave(function () {
  $("#secret-message").text(""); 
});