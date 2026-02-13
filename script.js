const nameInput = document.getElementById("name");
const objectInput = document.getElementById("object");
const placeInput = document.getElementById("place");
const adjectiveInput = document.getElementById("adjective");
const actionInput = document.getElementById("action");
const generateBtn = document.getElementById("generateBtn");
const storyOutput = document.getElementById("storyOutput");

// Story templates with multiple sentences
const storyTemplates = [
  "{name} wandered through {place}, feeling curious. Suddenly, they {action} an {adjective} {object}. It glowed in the dim light, captivating {name}'s attention.\nThey picked it up carefully, wondering what secrets it might hold. The adventure had just begun!",
  
  "In the heart of {place}, {name} was exploring when they noticed a {adjective} {object}. With a sense of awe, {name} {action} it.\nThe mysterious {object} seemed alive, shimmering with an unexplainable energy. This moment would be remembered forever.",
  
  "{name} couldn't believe their eyes in {place}. Right there, a {adjective} {object} lay before them. They {action} it and felt a strange warmth.\nExcitement and curiosity filled {name}'s heart. Could this {object} be magical?"
];

generateBtn.addEventListener("click", () => {
  const name = nameInput.value || "Alex";
  const object = objectInput.value || "mysterious object";
  const place = placeInput.value || "the forest";
  const adjective = adjectiveInput.value || "ancient";
  const action = actionInput.value || "stumbled upon";

  const randomIndex = Math.floor(Math.random() * storyTemplates.length);
  const template = storyTemplates[randomIndex];

  const story = template
    .replace(/{name}/g, name)
    .replace(/{object}/g, object)
    .replace(/{place}/g, place)
    .replace(/{adjective}/g, adjective)
    .replace(/{action}/g, action);

  storyOutput.textContent = story;
});
