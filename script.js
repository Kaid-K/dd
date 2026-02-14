// script.js

function selectOption(option) {
    if (option === 'yes') {
        // Add soft glow class to body
        document.body.classList.add("soft-glow");

        // Hide question and show cat heart
        document.getElementById('question').style.display = 'none'; 
        displayCatHeart(); 
    } else if (option === 'no') {
        document.getElementById('no-button').innerText = 'You sure?'; 
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; 
        yesButton.style.fontSize = newSize + 'px';
    } else {
        alert('Invalid option!');
    }
}

function moveNo() {
    let button = document.querySelector(".no");
    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 50);
    button.style.left = x + "px";
    button.style.top = y + "px";
}

function displayCat() {
    var imageContainer = document.getElementById('image-container');
    var catImage = new Image();
    catImage.src = 'cat.gif';
    catImage.alt = 'Cat';
    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
}

function displayCatHeart() {
    document.getElementById('image-container').innerHTML = ''; 
    var imageContainer = document.getElementById('image-container');
    var catHeartImage = new Image();
    catHeartImage.src = 'cat-heart.gif'; 
    catHeartImage.alt = 'Cat Heart';
    catHeartImage.onload = function() {
        imageContainer.appendChild(catHeartImage);
        document.getElementById('options').style.display = 'none'; 
        
        setTimeout(function() {
            imageContainer.innerHTML = ''; 

            // Create Valentine card
            var card = document.createElement('div');
            card.id = 'valentine-card';
            card.innerText = '💌 Open Me 💌';

            // Card styling
            card.style.width = '320px';
            card.style.height = '200px';
            card.style.backgroundColor = 'pink';
            card.style.border = '3px solid red';
            card.style.borderRadius = '15px';
            card.style.textAlign = 'center';
            card.style.lineHeight = '200px';
            card.style.fontSize = '22px';
            card.style.fontWeight = 'bold';
            card.style.cursor = 'pointer';
            card.style.transition = "all 0.5s ease";
            card.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";

            // Create message
            var message = document.createElement('p');
            message.innerText =
                "To My Princess Diana 💖👑\n\n" +
                "   I know we haven’t known each other for a very long time, but meeting you and getting to know you has honestly been one of my favorite things to do lately. I know this letter is really corny but it’s how I feel about you.\n\n" +
                "   I’m really glad we got to cross paths thanks to Maria, I don’t know where this connection between us is going but I’m hoping it ends with us together. I really enjoy the small things we do together and the company we give each other whenever we are free. I admire how caring you can be for me and how sweet a girl you are.  \n" +
                "   Somehow, in just a short time, you’ve become someone I look forward to with each passing day. I don't want to over complicate things I just want to let you know how amazing and beautiful you are, and I'm happy we met. Maybe next valentines we'll be together!";

            // Add class for downloaded font
            message.classList.add("letter-text");

            // Hide initially
            message.style.display = 'none';

            // Click animation
            card.onclick = function () {
                card.style.transform = "scale(1.05)";

                setTimeout(function () {
                    card.innerHTML = '';
                    card.appendChild(message);
                    message.style.display = 'block';

                    card.style.height = 'auto';
                    card.style.lineHeight = 'normal';
                    card.style.padding = '20px';
                }, 300);
            };

            imageContainer.appendChild(card);

        }, 5000);
    };
}

function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = "-20px";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    heart.style.animation = "fall 3s linear forwards";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
}


displayCat();
