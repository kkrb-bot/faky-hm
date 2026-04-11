
document.oncontextmenu = function () {return false;}


/* Ready
----------------------------------*/
$(function () {

    // pagetop update
    $('html,body').animate({ scrollTop: 0 }, '1');


    // loading
    var bar = new ProgressBar.Line(progress, {
        easing: 'easeInOut',
        duration: 2000,
        strokeWidth: 0.1,
        color: '#464545',
        trailWidth: 0.1,
        trailColor: '#2F2F2F',
        text: {
            style: {
            display: 'none',
            position: 'absolute',
            left: '50%',
            top: '50%',
            padding: '0',
            margin: '-30px 0 0 0',
            transform: 'translate(-50%,-50%)',
            'font-size': '1rem',
            color: '#fff',
        },
        autoStyleContainer: false
        }
    });

    bar.animate(1.0, function () {
        $(".loading__box-progress").fadeOut(10);
        $("body").css('overflowY','scroll');
        $(".loading__box-bg").fadeOut(800);
        $(".loading__box-anime").fadeOut(1000);
        $(".loading__box").fadeOut(1000);


        $(".section__text-undine-01").addClass("js-active");
        $(".section__text-undine-02").addClass("js-active");
        $(".section__text-undine-03").addClass("js-active");
        $(".section__text-undine-04").addClass("js-active");

        // $(".section__text-story").addClass("on");
    });

    // Swiper
    let Slider = new Swiper('.swiper-container', {
        loop: true,
        loopAdditionalSlides: 1,
        speed: 600,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },

        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });


    // Sparticle
    let informationFantasyLight = document.getElementById("informationFantasyLight");
    let storyFantasyLightWindow = document.getElementById("storyFantasyLightWindow");

    let window = new Sparticles(informationFantasyLight, {
        "composition":"source-over",
        "count":30,
        "speed":1,
        "parallax":0,
        "direction":50,
        "xVariance":20,
        "yVariance":20,
        "rotate":false,
        "rotation":0,
        "alphaSpeed":8,
        "alphaVariance":4,
        "minAlpha":0.4,
        "maxAlpha":1,
        "minSize":10,
        "maxSize":20,
        "style":"fill",
        "bounce":false,
        "drift":0,
        "glow":50,
        "twinkle":false,
        "color":["#feddbe" , "#fffef0"],
        "shape":"circle"
    });

    let window2 = new Sparticles(storyFantasyLightWindow, {
        "composition":"source-over",
        "count":30,
        "speed":1,
        "parallax":0,
        "direction":50,
        "xVariance":20,
        "yVariance":20,
        "rotate":false,
        "rotation":0,
        "alphaSpeed":8,
        "alphaVariance":4,
        "minAlpha":0.4,
        "maxAlpha":1,
        "minSize":10,
        "maxSize":20,
        "style":"fill",
        "bounce":false,
        "drift":0,
        "glow":50,
        "twinkle":false,
        "color":["#feddbe" , "#fffef0"],
        "shape":"circle"
    });
});

    /* Responsive Conditional branch
    ----------------------------------*/

    var regexp = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    if (window.navigator.userAgent.search(regexp) !== -1) {

        /* Mobile Device
        ----------------------------------*/
        $(function slideIn() {
            var menu = $('.navigation'),
                menuBtn = $('.header__button-nav'),
                body = $(document.body),
                menuHeight = menu.outerHeight();

            menuBtn.on('click', function () {
                body.toggleClass('active');
                $('.header__button-nav, .navigation , .overlay').toggleClass('active');
                $('html').toggleClass('scroll-prevent');
                if (body.hasClass('active')) {
                    menu.animate({ 'top': 0 }, 200);
                } else {
                    menu.animate({ 'top': -menuHeight }, 200);
                }
            });
        });

        $(window).on('load', function () {
            var body = $(document.body);

            var section01 = $('#c01').offset().top - 100;
            var section02 = $('#c02').offset().top - 100;
            var section03 = $('#c03').offset().top - 100;
            var section04 = $('#c04').offset().top + 300;


            $('.navigation__list .navigation__list-item-c01 a[href^="#"]').click(function () {
                $('html , body').animate({ scrollTop: section01 });
            });

            $('.navigation__list .navigation__list-item-c02 a[href^="#"]').click(function () {
                $('html , body').animate({ scrollTop: section02 });
            });

            $('.navigation__list .navigation__list-item-c03 a[href^="#"]').click(function () {
                $('html , body').animate({ scrollTop: section03 });
            });

            $('.navigation__list .navigation__list-item-c04 a[href^="#"]').click(function () {
                $('html , body').animate({ scrollTop: section04 });
            });


            $('.navigation__list .navigation__list-item a[href^="#"]').click(function () {
                if ($('.header__button-nav, .navigation , .overlay').hasClass('active')) {
                    $('.header__button-nav, .navigation , .overlay').removeClass('active');
                    $('html').removeClass('scroll-prevent');
                    body.removeClass('active');
                    return false;
                }
            });

            /*
            $('.section__contents-c02').on('inview', function (event, isInView) {
                if (isInView) {
                    $('.section__contents-c02 .section__text-story-01 img').addClass('fadeInUpBlur');
                    $('.section__contents-c02 .section__text-story-02 img').addClass('fadeInUpBlur');
                    $('.section__contents-c02 .section__text-story-03 img').addClass('fadeInUpBlur');
                    $('.section__contents-c02 .section__text-story-04 img').addClass('fadeInUpBlur');
                    $('.section__contents-c02 .section__text-story-05 img').addClass('fadeInUpBlur');
                } else { }
            });
            */

        })
    } else {

        /* PC
        ----------------------------------*/

        $(window).on('load', function () {

            var section01 = $('#c01').offset().top - 100;
            var section02 = $('#c02').offset().top - 100;
            var section03 = $('#c03').offset().top - 100;
            var section04 = $('#c04').offset().top - 100;

            $('.navigation__list .navigation__list-item-c01 a[href^="#"]').click(function () {
                $('html , body').animate({ scrollTop: section01 });
            });

            $('.navigation__list .navigation__list-item-c02 a[href^="#"]').click(function () {
                $('html , body').animate({ scrollTop: section02 });
            });

            $('.navigation__list .navigation__list-item-c03 a[href^="#"]').click(function () {
                $('html , body').animate({ scrollTop: section03 });
            });

            $('.navigation__list .navigation__list-item-c04 a[href^="#"]').click(function () {
                $('html , body').animate({ scrollTop: section04 });
            });


            function FixedAnime() {
                var elemTop = $('#main').offset().top;
                var scroll = $(window).scrollTop();
            if (scroll <= 20) {
                $('#navigation').addClass('is-default');
            } else if (scroll >= elemTop) {
                $('#navigation').removeClass('UpMove');
                $('#navigation').addClass('DownMove');
            } else {
                if ($('#navigation').hasClass('DownMove')) {
                    $('#navigation').addClass('is-default');
                    $('#navigation').removeClass('DownMove');
                    $('#navigation').addClass('UpMove');
                }
            }
        }

        $(window).scroll(function () {
            FixedAnime();
        });
        $(window).on('load', function () {
            FixedAnime();
        });

        });
    }

/* Resp_769
----------------------------------*/

$(function () {
    if (window.matchMedia('(min-width:769px)').matches) {
    } else {
    $('.section__contents-c02').on('inview', function (event, isInView) {
        if (isInView) {
            $('.section__contents-c02 .section__text-story-01 img').addClass('fadeInUpBlur');
            $('.section__contents-c02 .section__text-story-02 img').addClass('fadeInUpBlur');
            $('.section__contents-c02 .section__text-story-03 img').addClass('fadeInUpBlur');
            $('.section__contents-c02 .section__text-story-04 img').addClass('fadeInUpBlur');
            $('.section__contents-c02 .section__text-story-05 img').addClass('fadeInUpBlur');
        } else { }
    });
    }
})

/* Resp_resize
----------------------------------*/
window.addEventListener("resize", () => {
    $('.section__contents-c02').on('inview', function (event, isInView) {
        if (isInView) {
            $('.section__contents-c02 .section__text-story-01 img').addClass('fadeInUpBlur');
            $('.section__contents-c02 .section__text-story-02 img').addClass('fadeInUpBlur');
            $('.section__contents-c02 .section__text-story-03 img').addClass('fadeInUpBlur');
            $('.section__contents-c02 .section__text-story-04 img').addClass('fadeInUpBlur');
            $('.section__contents-c02 .section__text-story-05 img').addClass('fadeInUpBlur');
        } else { }
    });
    console.log("resize");
}, false);