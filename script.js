$(document).ready(function () {

    // Smooth scrolling for section links
    $('a[href^="#"]').on('click', function (e) {

        let target = $(this).attr('href');

        if (target.length > 1 && $(target).length) {
            e.preventDefault();

            $('html, body').animate({
                scrollTop: $(target).offset().top
            }, 700);
        }
    });

    // Welcome message
    console.log("Welcome to My Personal Portfolio!");

    // Card hover effect
    $('.card').hover(
        function () {
            $(this).css('box-shadow',
                '0 8px 20px rgba(170, 110, 180, 0.2)');
        },
        function () {
            $(this).css('box-shadow',
                '0 3px 10px rgba(0,0,0,0.07)');
        }
    );

});