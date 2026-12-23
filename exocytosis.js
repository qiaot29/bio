const story = [
  {
    id: 1,
    text: "You are a cell that has just made a protein that you want to release into your environment. Where was the protein made?",
    options: [
      { text: "in the nucleus!!", nextId: 2 },
      { text: "in the cytoplasm!!", nextId: 3 },
      { text: "in the rough ER!!", nextId: 4 }
    ]
  },
  {
    id: 2,
    text: "In the nucleus, you only see DNA and RNA being made, but no proteins :(",
    options: [
      { text: "Look elsewhere", nextId: 1 }
    ]
  },
  {
    id: 3,
    text: "In the cytoplasm, you do see proteins being made by free floating ribosomes, but these proteins are not going to leave the cell. Instead, they are going to be used for various purposes within the cell.",
    options: [
      { text: "Look elsewhere", nextId: 1 }
    ]
  },
  {
    id: 4,
    text: "In the rough ER, you see proteins being made by ribosomes that are attached to the rough ER. Here you find the protein you want to export!! What do you do next?",
    options: [
      { text: "use magic to transport the protein to the extracellular space", nextId: 5 },
      { text: "use vesicles to transport the protein to the Golgi apparatus", nextId: 6 },
      { text: "use vesicles to transport the protein to the cell membrane", nextId: 7 }
    ]
  },
  {
    id: 5,
    text: "me when I'm being extra and chose the silly option",
    options: [
      { text: "Go back and choose a real option, unless we eventually prove magic to be the answer, then you can come back and call me a dumdum.", nextId: 4 }
    ]
  },
  {
    id: 6,
    text: "You use vesicles to transport the protein to the Golgi apparatus. The Golgi apparatus modifies and packages the protein for export.",
    options: [
      { text: "use vesicles to transport the protein to the cell membrane", nextId: 8 }
    ]
  },
  {
    id: 7,
    text: "You use vesicles to transport the protein to the cell membrane. The protein is then released into the extracellular space. However, the protein was not modified by the Golgi apparatus and thus doesn't work correctly.",
    options: [
      { text: "Let's go back to the rough ER and try again!!", nextId: 4 }
    ]
  },
  {
    id: 8,
    text: "You are at the cell membrane. The protein is now ready to be released into the extracellular space.",
    options: [
      { text: "the vesicle fuses with the cell membrane and the protein is released into the extracellular space!!", nextId: 9 }
    ]
  },
  {
    id: 9,
    text: "The protein is now in the extracellular space and can perform its function!! Congrats!!",
    options: [
      { text: "Now we can do it all over again!!", nextId: 1 }
    ]
  }
];

const storyTextEl = document.getElementById('storyText');
const choicesEl = document.getElementById('choices');

// Function to show a scene by id
function showScene(sceneId) {
  // Find the scene object by id
  const scene = story.find(s => s.id === sceneId);
  // Display the scene text
  storyTextEl.textContent = scene.text;
  // Clear old choices
  choicesEl.innerHTML = '';
  // Create a button for each option
  scene.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.textContent = opt.text;
    btn.addEventListener('click', () => {
      showScene(opt.nextId);
    });
    choicesEl.appendChild(btn);
  });
}

// Start the story at scene 1
showScene(1);