const customName = document.getElementById('customname');
const randomize = document.querySelector('.randomize');
const story = document.querySelector('.story');

function randomValueFromArray(array){
  const random = Math.floor(Math.random()*array.length);
  return array[random];
}

const stortyText = "It was 94 fahrenheit outside, so :insertx: went for a walk. When they got to :inserty:, they stared in horror for a few moments, then :insertz:. Bob saw the whole thing, but was not surprised — :insertx: weighs 300 pounds, and it was a hot day.";

const insertX = [
    "Willy the Goblin",
    "Big Daddy",
    "Father Christmas"
];

const insertY = [
    "the soup kitchen",
    "Disneyland",
    "the White House"
];

const insertZ = [
    "spontaneously combusted",
    "melted into a puddle on the sidewalk",
    "turned into a slug and crawled away"
];

randomize.addEventListener('click', result);

function result() {
    let newStory = stortyText;

    let xItem,yItem,zItem;
    xItem = randomValueFromArray(insertX);
    yItem = randomValueFromArray(insertY);
    zItem = randomValueFromArray(insertZ);
    
    newStory.replace(":insertx:",xItem);
    newStory.replace(":inserty:",yItem);
    newStory.replace(":insertz:",zItem);

    if(customName.value !== '') {
        const name = customName.value;
        newStory.replace("Bob",name);

    }

    if(document.getElementById("uk").checked) {
        const weight = Math.round(300/8) + " stone";
        const temperature =  Math.round((94-32)*5/9) + " centigrade";
        newStory.replace("94 fahrenheit",weight);
        newStory.replace("300 pounds",temperature);
    }

    story.textContent = newStory;
    story.style.visibility = 'visible';
}