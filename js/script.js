$(function () {
    // --- FVスライダー ---
    if ($.fn.slick) {
        $(".js-hero-slider").slick({
            autoplay: true,
            autoplaySpeed: 3500,
            speed: 1400,
            fade: true,
            arrows: false,
            dots: false,
            pauseOnHover: false,
            pauseOnFocus: false,
        });
    }

    const $hamburger = $("#js-hamburger");
    const $nav = $("#js-navigation");

    function openHamburger() {
        $hamburger.addClass("is-open");
        $hamburger.attr({
            "aria-expanded": "true",
            "aria-label": "メニューを閉じる"
        });
        $nav.css("display", "flex");
        $nav[0].offsetHeight; // Force reflow
        $nav.addClass("is-open");
    }

    function closeHamburger(immediate) {
        $hamburger.removeClass("is-open");
        $nav.removeClass("is-open");
        $hamburger.attr({
            "aria-expanded": "false",
            "aria-label": "メニューを開く"
        });
        if (immediate === true) {
            $nav.css("display", "none");
        } else {
            setTimeout(function () {
                if (!$nav.hasClass("is-open")) {
                    $nav.css("display", "none");
                }
            }, 400);
        }
    }

    $hamburger.on("click", function () {
        if ($hamburger.hasClass("is-open")) {
            closeHamburger();
        } else {
            openHamburger();
        }
    });

    // --- Escキーでハンバーガーメニューを閉じる ---
    $(document).on("keydown", function (e) {
        if (e.key === "Escape" && $hamburger.hasClass("is-open")) {
            closeHamburger();
            $hamburger.trigger("focus");
        }
    });

    $("#js-navigation a, .pc-nav a, .footer-nav a, .page-top-btn").on("click", function (e) {
        const href = $(this).attr("href");

        if (!href || !href.startsWith("#") || href === "#") {
            return;
        }

        const $target = $(href);

        if (!$target.length) {
            return;
        }

        e.preventDefault();

        closeHamburger();

        const headerHeight = $(".header").outerHeight() || 68;

        $("html, body").stop().animate(
            {
                scrollTop: $target.offset().top - headerHeight
            },
            1500,
            "swing"
        );
    });

    // --- ページトップボタンの制御 ---
    const $window = $(window);
    const $pageTopBtn = $(".page-top-btn");

    function togglePageTopBtn() {
        if ($window.scrollTop() > 300) {
            $pageTopBtn.addClass("is-visible");
        } else {
            $pageTopBtn.removeClass("is-visible");
        }
    }

    $window.on("scroll", togglePageTopBtn);
    togglePageTopBtn(); // 初期化時にスクロール位置を判定

    $window.on("resize", function () {
        if (window.matchMedia("(min-width: 768px)").matches) {
            closeHamburger(true);
        }
    });
});