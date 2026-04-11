$(function () {
  const mediaQuery = window.matchMedia('(max-width: 768px)');

  handle(mediaQuery);

  var bar = new ProgressBar.Line(progress, {
    easing: 'easeInOut',
    duration: 2000,
    strokeWidth: 0.1,
    color: '#464545',
    trailWidth: 0.1,
    trailColor: '#2F2F2F',
    text: {
      style: {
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

  let mySwiper = new Swiper('.swiper-container', {
    loop: true,
    speed: 4000,
    autoplay: {
      delay: 8000,
    },
    effect: 'fade',
    fadeEffect: {
      crossFade: true
    },
  })

  $(window).on("scroll touchmove", function () {
    $('.ico-top').css('display', 'none').delay(500).fadeIn('slow');
  });

  $('.pageLink a[href^="#"]').click(function () {
    var adjust = 80;
    var speed = 500;
    var href = $(this).attr("href");
    var target = $(href == "#" || href == "" ? 'html' : href);
    var position = target.offset().top - adjust;
    $("html, body").animate({ scrollTop: position }, speed, "swing");
    return false;
  });

  if (window.navigator.userAgent.indexOf("Chrome") >= 0 && window.navigator.userAgent.indexOf("Edge") == -1) {
  } else {
    APNG.ifNeeded().then(function () {
      var images = document.querySelectorAll(".apng-image");
      for (var i = 0; i < images.length; i++){ APNG.animateImage(images[i]); }
    });
  }

      bar.animate(1.0, function () {
        $(".progress").fadeOut(10);
        $(".load_animLeft").addClass("animLeft");
        $(".load_animRight").addClass("animRight");
        $(".fusumaArea").fadeOut(800);
        $(".fusumaBg").fadeOut(800);
        $(".l-load .images").fadeOut(800);
        $(".l-load .txt").fadeOut(800);
        $(".js-load").fadeOut(1000);
        $(".elogo").addClass("on");
      });


  if (window.matchMedia('(min-width: 768px)').matches) {

    $(function () {

    });

  } else {
    $(function () {
    });

  };

  mediaQuery.addListener(handle);

  function handle(mm) {
    if (mm.matches) {

      $(function () {
        var canvas = document.getElementById("visual");
        var ctx = canvas.getContext("2d");
        var imgCnt = 140;
        var aryImg = [];
        var cvsw = 765;
        var cvsh = 1120;
        var imgBaseSizeW = 313;
        var imgBaseSizeH = 194;
        var aspectMax = 0.01;
        var aspectMin = 0.01;
        var speedMax = 0.1;
        var speedMin = 0.1;
        var angleAdd = 4;

        var wind = 0.6;
        var newWind = 4;
        var windMax = 4;
        var windMin = 1;

        var img = new Image();
        img.src = "./assets/images/cmn/hanabira.png";
        img.onload = flow_start;

        function setImagas() {
          var aspect = 0;
          for (var i = 0; i < imgCnt; i++) {
            aspect = Math.random() * (aspectMax - aspectMin) + aspectMin;
            aryImg.push({
              "posx": Math.random() * cvsw,
              "posy": Math.random() * cvsh,
              "sizew": imgBaseSizeW * aspect,
              "sizeh": imgBaseSizeH * aspect,
              "speedy": Math.random() * (speedMax - speedMin) + speedMin,
              "angle": Math.random() * 360,
            });
          }
        }

        var idx = 0;
        var cos = 0;
        var sin = 0;
        var rad = Math.PI / 180;

        function flow() {
          ctx.clearRect(0, 0, cvsw, cvsh);
          for (idx = 0; idx < imgCnt; idx++) {
            aryImg[idx].posx += wind / aryImg[idx].sizew;
            aryImg[idx].posy += aryImg[idx].speedy;
            (idx % 2) ? aryImg[idx].angle += 1 : aryImg[idx].angle -= 1;
            cos = Math.cos(aryImg[idx].angle * rad);
            sin = Math.sin(aryImg[idx].angle * rad);
            ctx.setTransform(cos, sin, sin, cos, aryImg[idx].posx, aryImg[idx].posy);
            ctx.drawImage(img, 0, 0, aryImg[idx].sizew, aryImg[idx].sizeh);
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            if (aryImg[idx].posy >= cvsh) {
              aryImg[idx].posy = -aryImg[idx].sizeh;
              if (imgCnt < idx) {
                aryImg.splice(idx, 1);
              }
            }
            if (aryImg[idx].posx >= cvsw) {
              aryImg[idx].posx = -aryImg[idx].sizew;
              if (imgCnt < idx) {
                aryImg.splice(idx, 1);
              }
            }
          }
        }

        function flow_start() {
          setImagas();
          setInterval(flow, 10);
        }

        $(".navButton").on("click", function () {
          if ($(this).hasClass("active")) {
          } else {
            $(this).removeClass("active");
          }
        });
        $(".menuTxt").on("click", function () {
          if ($('.navButton').hasClass("active")) {
            $('.navButton').removeClass("active");
          } else {
          }
        });
        $(".navButton , .menuTxt").click(function () {
          $(this).toggleClass('active');
          if ($('.js-nav').css("display") == "none") {
            $('.js-nav').fadeIn('fast');
          } else {
            $('.js-nav').fadeOut('fast');
          }
        });

      });

    } else {
      $(function () {
        skrollr.init();

        var canvas = document.getElementById("visual");
        var ctx = canvas.getContext("2d");
        var imgCnt = 180;
        var aryImg = [];
        var cvsw = 1280;
        var cvsh = 720;
        var imgBaseSizeW = 313;
        var imgBaseSizeH = 194;
        var aspectMax = 0.02;
        var aspectMin = 0.01;
        var speedMax = 0.3;
        var speedMin = 0.1;
        var angleAdd = 4;
        var img = new Image();
        img.src = "./assets/images/cmn/hanabira.png";
        img.onload = flow_start;

        function setImagas() {
          var aspect = 0;
          for (var i = 0; i < imgCnt; i++){
            aspect = Math.random() * (aspectMax - aspectMin) + aspectMin;
            aryImg.push({
              "posx": Math.random() * cvsw,
              "posy": Math.random() * cvsh,
              "sizew": imgBaseSizeW * aspect,
              "sizeh": imgBaseSizeH * aspect,
              "speedy": Math.random() * (speedMax - speedMin) + speedMin,
              "angle": Math.random() * 360,
            });
          }
        }

        var idx = 0;
        var cos = 0;
        var sin = 0;
        var rad = Math.PI / 180;

        function flow() {
          ctx.clearRect(0, 0, cvsw, cvsh);
          for (idx = 0; idx < imgCnt; idx++){
            aryImg[idx].posy += aryImg[idx].speedy;
            aryImg[idx].angle += Math.random() * angleAdd;
            cos = Math.cos(aryImg[idx].angle * rad);
            sin = Math.sin(aryImg[idx].angle * rad);
            ctx.setTransform(cos, sin, sin, cos, aryImg[idx].posx, aryImg[idx].posy);
            ctx.drawImage(img, 0, 0, aryImg[idx].sizew, aryImg[idx].sizeh);
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            if (aryImg[idx].posy >= cvsh) {
              aryImg[idx].posy = -aryImg[idx].sizeh;
            }
          }
        }

        function flow_start() {
          setImagas();
          setInterval(flow, 10);
        }
      });


    }
  }
});