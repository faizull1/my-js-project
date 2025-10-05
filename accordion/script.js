const data = [
  {
    id: "1",
    question: "Explain the difference between '==' and '===' in JavaScript.",
    answer:
      "The **'=='** (equality) operator performs **type coercion** before comparison, meaning it tries to convert the operands to the same type. The **'==='** (strict equality) operator compares both the **value and the type** without any coercion. Use '===' for predictable behavior.",
  },
  {
    id: "2",
    question: "What is event bubbling and event capturing?",
    answer:
      "**Event Bubbling** is when an event starts at the target element and propagates **up** through its ancestors to the root of the DOM. **Event Capturing** (less common) is when the event starts at the root and propagates **down** to the target element. By default, events use the bubbling phase.",
  },
  {
    id: "3",
    question: "Describe the CSS Box Model.",
    answer:
      "The **CSS Box Model** defines how elements are rendered on a page. It's composed of four parts, from inside out: **Content**, **Padding** (space around content), **Border**, and **Margin** (space outside the border). By default, CSS uses the `content-box` model, but `border-box` is often preferred as it includes padding and border within the element's set width/height.",
  },
  {
    id: "4",
    question: "What is a closure in JavaScript?",
    answer:
      "A **closure** is when a function retains access to its lexical (surrounding) scope even when the function is executed outside that scope. It 'closes over' the variables of its parent function, allowing it to access and manipulate them later.",
  },
  {
    id: "5",
    question: "What is the purpose of the 'viewport' meta tag?",
    answer:
      "The `viewport` meta tag is crucial for **responsive web design**. It tells the browser how to control the page's dimensions and scaling. The standard setting (`width=device-width, initial-scale=1.0`) ensures the website adjusts correctly to various device screen sizes.",
  },
  {
    id: "6",
    question: "What are the advantages of using a CSS preprocessor (like SASS/LESS)?",
    answer:
      "Preprocessors extend CSS with capabilities like **variables**, **nesting**, **mixins** (reusable code blocks), and **functions**. This makes CSS more maintainable, reusable, and easier to organize, especially for large projects. The preprocessor compiles this enhanced code into standard CSS.",
  },
  {
    id: "7",
    question: "Explain the concept of 'hoisting' in JavaScript.",
    answer:
      "**Hoisting** is JavaScript's behavior of moving declarations to the top of the current scope (either global or function/block scope) during the compilation phase. Only the declaration is hoisted, not the initialization. `var` declarations are hoisted, but `let` and `const` declarations are also hoisted but create a 'temporal dead zone' until initialization.",
  },
  {
    id: "8",
    question: "What is the difference between synchronous and asynchronous operations?",
    answer:
      "**Synchronous** operations are executed sequentially; each operation must complete before the next one starts. **Asynchronous** operations are non-blocking; they start and then run in the background, allowing the main program execution to continue immediately. Examples of async include network requests and timers (handled via the Event Loop).",
  },
  {
    id: "9",
    question: "What is `document.ready()` and how does it relate to defer/async?",
    answer:
      "**`document.ready()`** (common in jQuery) waits until the entire DOM structure is fully loaded before executing code. For modern JS, using the `defer` or `async` attributes on a `<script>` tag is preferred. **`defer`** executes the script after the HTML is parsed, preserving order. **`async`** executes the script as soon as it's downloaded, without blocking HTML parsing, and doesn't preserve order.",
  },
  {
    id: "10",
    question: "What is the critical rendering path (CRP)?",
    answer:
      "The **Critical Rendering Path (CRP)** is the sequence of steps a browser takes to convert HTML, CSS, and JavaScript into pixels on the screen. Optimizing the CRP—by minimizing the number of critical resources, download size, and the time to first render—is essential for fast page loading and better perceived performance.",
  },
];


const accordionWrap = document.querySelector('.accordion');

function createAccordionData() {
    accordionWrap.innerHTML = data.map(dataItem=> `
        <div class=".accordion_item"> 
            <div class="accordion_title">
                <h3>${dataItem.question}</h3>
                <i class="fa-solid fa-arrow-up"></i>
            </div>
            <div class="accordion_content">
                <p>${dataItem.answer}</p>
            </div>
        </div>

    `).join(" ");
}


createAccordionData();


const getAccordionTitles = document.querySelectorAll('.accordion_title');


getAccordionTitles.forEach(curItem => {
    curItem.addEventListener('click', (event) => {
        if(curItem.classList.contains('active')) {
            curItem.classList.remove('active')
        }else{
            let getAlreadyAddedActiveClasses = document.querySelectorAll('.active');
            getAlreadyAddedActiveClasses.forEach(currentActiveElements => {
                currentActiveElements.classList.remove('active')
            });

            curItem.classList.add('active');


        }
    });
});