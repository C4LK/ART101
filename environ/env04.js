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

  $(".antlerqueen").attr("src", "images/shauna shipman.jpeg");

} else if (character[queenCount] === "Natalie") {

  $(".antlerqueen").attr("src", "images/natalie.jpeg");
} else if (character[queenCount] === "Lottie") {
  
  $(".antlerqueen").attr("src", "images/lottie.jpeg");
} else if (character[queenCount] === "Taissa") {
  
  $(".antlerqueen").attr("src", "images/taissa.jpeg");
} else if (character[queenCount] === "Misty") {
 
  $(".antlerqueen").attr("src", "images/misty.jpeg");
} else {
  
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