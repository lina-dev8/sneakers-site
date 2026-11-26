$(function () {
  const $menuButton = $(".menu-button");
  const $navigation = $(".navigation");

  // 汉堡菜单：点击打开或关闭
  $menuButton.on("click", function () {
    const isOpen = $(this).attr("aria-expanded") === "true";

    $(this).attr("aria-expanded", String(!isOpen));
    $navigation
      .toggleClass("is-open", !isOpen)
      .attr("aria-hidden", String(isOpen));
  });

  // 点菜单链接后关闭菜单，并平滑滚动到对应区域
  $('a[href^="#"]').on("click", function (event) {
    const $target = $($(this).attr("href"));

    if (!$target.length) return;

    event.preventDefault();

    $menuButton.attr("aria-expanded", "false");
    $navigation.removeClass("is-open").attr("aria-hidden", "true");

    $("html, body").animate({
      scrollTop: $target.offset().top
    }, 600);
  });

  // PICK UP 图片轮播
  $(".pickup-list").slick({
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    dots: true,
    responsive: [
      {
        breakpoint: 760,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  });

  // FEATURE 卡片滚动淡入
  const $featureCards = $(".feature-card");
  $featureCards.addClass("fade-in");

  function showCardsOnScroll() {
    const visiblePoint = $(window).scrollTop() + $(window).height() - 80;

    $featureCards.each(function () {
      if ($(this).offset().top < visiblePoint) {
        $(this).addClass("is-visible");
      }
    });
  }

  $(window).on("scroll load", showCardsOnScroll);
  showCardsOnScroll();

  // 表单演示：显示提示，不会真的发送邮件
  $(".contact-form").on("submit", function (event) {
    event.preventDefault();
    alert("お問い合わせありがとうございます。");
    this.reset();
  });
});