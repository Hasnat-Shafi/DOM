// A good practice is to wrap the code in a function that runs when the DOM is fully loaded,
// though since the <script> tag is at the end of the body in index.html, it will work without it.

// --- Task a: Write a click event handler to the "Change Background Color" button ---
// to change the background color of the <body> to #CCCCFF

const changeBgBtn = document.getElementById('changeBgBtn');
const bodyElement = document.body;

changeBgBtn.addEventListener('click', () => {
    // 1. Select the body element and change its style property
    bodyElement.style.backgroundColor = '#CCCCFF';
    console.log('Task a: Background color changed.');
});

// --- Task b: Write a click event handler to "Add List Item" button ---
// to append a new <li> with the text "Item n" to the <ul>.

const addItemBtn = document.getElementById('addItemBtn');
const list = document.getElementById('myList');

addItemBtn.addEventListener('click', () => {
    // 1. Calculate n (current list item count + 1)
    const listItemCount = list.getElementsByTagName('li').length;
    const nextItemNumber = listItemCount + 1;
    
    // 2. Create the new <li> element
    const newListItem = document.createElement('li');
    
    // 3. Set the text content (Item n)
    newListItem.textContent = `Item ${nextItemNumber}`;
    
    // 4. Append the new <li> to the <ul>
    list.appendChild(newListItem);
    
    console.log(`Task b: Added list item: Item ${nextItemNumber}`);
});

// --- Task c: Add a keyup event listener to the input field ---
// so that as you type, the text inside <div id="output"> updates to match the input.

const inputField = document.getElementById('myInput');
const outputDiv = document.getElementById('output');

inputField.addEventListener('keyup', (event) => {
    // 1. Get the current value from the input field
    const inputValue = event.target.value;
    
    // 2. Update the text content of the output div
    outputDiv.textContent = inputValue;
    
    console.log('Task c: Output synchronized.');
});
const remove = document.getElementById('remove');
remove.addEventListener('click', () => {
// Check and remove in one line
if (list.lastElementChild) {
    list.lastElementChild.remove();
    console.log('Removed the last list item using .remove().');
}});