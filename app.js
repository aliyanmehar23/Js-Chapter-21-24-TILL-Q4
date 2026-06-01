function show(id, result) {
    document.getElementById(id).innerHTML = result;
}

var questions = [

{
    title: "Q1. Write a program that takes two user inputs for first and last name using prompt and merge them in a new variable titled fullName. Greet the user using his full name.",
    run: function(id) {
        var firstName = prompt("Enter first name:");
        var lastName = prompt("Enter last name:");
        var fullName = firstName + " " + lastName;

        show(id, "Hello " + fullName);
    }
},

{
    title: "Q2. Write a program to take a user input about his favorite mobile phone model. Find and display the length of user input in your browser.",
    run: function(id) {
        var phone = prompt("Enter your favorite mobile phone model:");

        show(
            id,
            "My favorite phone is: " + phone +
            "<br>Length of string: " + phone.length
        );
    }
},

{
    title: "Q3. Write a program to find the index of letter 'n' in the word 'Pakistani' and display the result in your browser.",
    run: function(id) {
        var word = "Pakistani";
        var index = word.indexOf("n");

        show(
            id,
            "String: " + word +
            "<br>Index of 'n': " + index
        );
    }
},

{
    title: "Q4. Write a program to find the last index of letter 'l' in the word 'Hello World' and display the result in your browser.",
    run: function(id) {
        var word = "Hello World";
        var index = word.lastIndexOf("l");

        show(
            id,
            "String: " + word +
            "<br>Last Index of 'l': " + index
        );
    }
}

];

var container = document.getElementById("container");

questions.forEach(function(q, index) {

    var resultId = "result" + index;

    container.innerHTML += `
        <div class="question">
            <h3>${q.title}</h3>
            <button onclick="questions[${index}].run('${resultId}')">
                Run Code
            </button>
            <div id="${resultId}" class="output"></div>
        </div>
    `;
});