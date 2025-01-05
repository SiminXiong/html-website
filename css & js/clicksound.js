document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById('transfer');
    const sound = document.getElementById('clicksound');

    if (button && sound) {
        button.addEventListener('click', function(event) {
            //play sound
            sound.play().catch(function(error) {
                console.error("music fail:", error);
            });

            
            setTimeout(function() {
                window.location.href = "subpage1.html"; 
            }, 500); 
        });
    } else {
        console.error("button or music can'f found");
    }
});

document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById('transfer2');
    const sound = document.getElementById('clicksound2');

    if (button && sound) {
        button.addEventListener('click', function(event) {
            
            sound.play().catch(function(error) {
                console.error("fail:", error);
            });

            
            setTimeout(function() {
                window.location.href = "subpage2.html"; 
            }, 500);            
        });
    } else {
        console.error("button or music can'f found");
    }
});

document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById('transfer3');
    const sound = document.getElementById('clicksound3');

    if (button && sound) {
        button.addEventListener('click', function(event) {
            
            sound.play().catch(function(error) {
                console.error("music fail:", error);
            });

            //postpone time to the new page
            setTimeout(function() {
                window.location.href = "subpage3.html"; 
            }, 500); 
        });
    } else {
        console.error("button or music can'f found");
    }
});