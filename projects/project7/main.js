let keyDisplay = document.querySelector(".key-display");
let synth;


async function playSound(event) {
  // Start the audio system after a key is pressed
  await Tone.start();


  // Create the synthesizer after the first key press
  if (!synth) {
    synth = new Tone.AMSynth().toDestination();
  }


  // Store the key that was pressed
  let key = event.key.toLowerCase();


  // Display the key on the page
  keyDisplay.textContent = key;

  keyDisplay.classList.remove("pop");
  void keyDisplay.offsetWidth;
  keyDisplay.classList.add("pop");


  if (key === "a") {
    synth.triggerAttackRelease("A3", "2n");
    document.body.style.backgroundColor = "#ffffff";
  }

  else if (key === "s") {
    synth.triggerAttackRelease("C4", "2n");
    document.body.style.backgroundColor = "#d7d7d6";
  }

  else if (key === "d") {
    synth.triggerAttackRelease("D4", "2n");
    document.body.style.backgroundColor = "#acacac";
  }

  else if (key === "f") {
    synth.triggerAttackRelease("E4", "2n");
    document.body.style.backgroundColor = "#878787";
  }

  else if (key === "g") {
    synth.triggerAttackRelease("C#4", "2n");
    document.body.style.backgroundColor = "#505050";
  }

  else if (key === "h") {
    synth.triggerAttackRelease("A4", "2n");
    document.body.style.backgroundColor = "#363636";
  }

  else if (key === "j") {
    synth.triggerAttackRelease("G#4", "2n");
    document.body.style.backgroundColor = "#232323";
  }

  else if (key === "k") {
    synth.triggerAttackRelease("D5", "2n");
    document.body.style.backgroundColor = "#000000";
  }
}

// Listen for a keyboard press anywhere on the page
document.addEventListener("keydown", playSound);

