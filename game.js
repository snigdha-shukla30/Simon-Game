// THE SIMON GAME

// Define the possible button colors
var buttonColours = ["red", "blue", "green", "yellow"];

// Initialize arrays to store the user's and game's color sequences
var userClickedPattern = [];
var gamePattern = [];

// Initialize variables to track the game's state and level
var track = false;
var level = 0;

// Event listener for key press to start the game
$("document").keypress(function () {
  // Check if the game is not already in progress
  if (!track) {
    // Update the level title and start the game sequence
    $("#level-title").text("Level " + level);
    nextSequence();
    track = true;
  }
});

// Event listener for button clicks
$(".btn").click(function () {
  // Get the ID of the clicked button (i.e., the chosen color)
  var userChosenColor = $(this).attr("id");

  // Add the chosen color to the user's sequence
  userClickedPattern.push(userChosenColor);

  // Play a sound and animate the button press
  makesound(userChosenColor);
  animatePress(userChosenColor);

  // Check the user's answer
  checkAnswer(userClickedPattern.length - 1);
});

// Function to generate the next sequence of colors
function nextSequence() {
  // Reset the user's sequence
  userClickedPattern = [];

  // Increment the level and update the level title
  level++;
  $("#level-title").text("Level " + level);

  // Generate a random number to select a color
  var randomNumber = Math.floor(Math.random() * 4);

  // Select a random color from the possible colors
  var randomChosenColor = buttonColours[randomNumber];

  // Add the chosen color to the game's sequence
  gamePattern.push(randomChosenColor);

  // Animate the button press and play a sound
  $("#" + randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
  
  makesound(randomChosenColor);
  animatePress(randomChosenColor);
}

// Function to play a sound for a given color
function makesound(name) {
  // Create a new audio object with the sound file for the given color
  var audio = new Audio("sounds/" + name + ".mp3");

  // Play the sound
  audio.play();
}

// Function to animate a button press for a given color
function animatePress(currentColor) {
  // Add the "pressed" class to the button to animate the press
  $("#" + currentColor).addClass("pressed");

  // Remove the "pressed" class after 100ms to end the animation
  setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}

// Function to check the user's answer
function checkAnswer(currentLevel) {
  // Check if the user's answer matches the game's sequence
  if (gamePattern[currentLevel] == userClickedPattern[currentLevel]) {
    console.log("Success");

    // If the user's answer is correct, check if the level is complete
    if (gamePattern.length == userClickedPattern.length) {
      // If the level is complete, proceed to the next level after a delay
      setTimeout(function () {
        nextSequence();
      }, 100);
    }
  } else {
    console.log("Wrong");

    // If the user's answer is incorrect, play a wrong sound and animate the game over
    makesound("wrong");
    $("body").addClass("game-over");
    setTimeout(function () {
      $("body").removeClass("game-over");
    }, 200);

    // Update the level title to game over and restart the game
    $("#level-title").text("Game over , Press any key to Restart");
    startOver();
  }
}

// Function to restart the game
function startOver() {
  // Reset the level, game pattern, and track variables
  level = 0;
  gamePattern = [];
  track = false;
}
