$(document).ready(function() {
    
    // 1. Initial Page Fade-In (Multi-page transition effect)
    $('body').fadeIn(800);

    // 2. Initialize AOS (Animate On Scroll)
    AOS.init({
        once: true, // Animations happen only once while scrolling down
        offset: 100,
        duration: 800,
        easing: 'ease-in-out-cubic',
    });

    // 3. Navbar Background on Scroll
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('#mainNav').addClass('scrolled');
        } else {
            $('#mainNav').removeClass('scrolled');
        }
    });

    // 4. Smooth Scrolling for Anchor Links
    $('.scroll-link').on('click', function(e) {
        if (this.hash !== "") {
            e.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70 // offset for fixed nav
            }, 800, function(){
                window.location.hash = hash;
            });
        }
    });

    // 5. Cross-Page Link Fade-Out Transition
    $('.nav-link-transition').on('click', function(e) {
        e.preventDefault();
        var targetUrl = $(this).attr('href');
        
        // Only animate if going to a different page
        if (targetUrl !== window.location.pathname.split('/').pop() && targetUrl !== "") {
            $('body').fadeOut(500, function() {
                window.location.href = targetUrl;
            });
        }
    });

    // 6. Animate Skill Bars on Scroll (About Page)
    // Checks if the element is in the viewport
    function isScrolledIntoView(elem) {
        if ($(elem).length === 0) return false;
        var docViewTop = $(window).scrollTop();
        var docViewBottom = docViewTop + $(window).height();
        var elemTop = $(elem).offset().top;
        var elemBottom = elemTop + $(elem).height();
        return ((elemBottom <= docViewBottom) && (elemTop >= docViewTop));
    }

    // Trigger width animation when scrolled into view
    $(window).on('scroll', function() {
        $('.skill-fill').each(function() {
            if (isScrolledIntoView(this)) {
                var targetWidth = $(this).data('width');
                $(this).css('width', targetWidth);
            }
        });
    });

    // Trigger once on load in case bars are already in viewport
    $(window).trigger('scroll');
});