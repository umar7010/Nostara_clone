var closeBtn = document.getElementById('closePromo');
var promoBar = document.getElementById('promoBar');

closeBtn.addEventListener('click', function () {
    promoBar.style.display = 'none';
});


var blackHearts = document.querySelectorAll('.black');
var redHearts = document.querySelectorAll('.red');

blackHearts.forEach(function (bheart, index) {
    var rheart = redHearts[index];

    bheart.addEventListener('click', function () {
        rheart.style.display = 'block';
        bheart.style.display = 'none';
    });

    rheart.addEventListener('click', function () {
        rheart.style.display = 'none';
        bheart.style.display = 'block';
    });
});


