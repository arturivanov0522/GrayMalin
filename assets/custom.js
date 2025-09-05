// function isARCapableMobile() {
//   const nav = typeof navigator !== 'undefined' ? navigator : {};
//   const ua = nav.userAgent || '';
//   const uaLower = ua.toLowerCase();

//   // Touch-first gate to avoid desktop touch hardware
//   const hasTouch =
//     (typeof nav.maxTouchPoints === 'number' && nav.maxTouchPoints > 0) ||
//     (typeof window !== 'undefined' &&
//       window.matchMedia &&
//       window.matchMedia('(any-pointer: coarse)').matches);
//   if (!hasTouch) return false;

//   // ---------- iOS / iPadOS (Quick Look) ----------
//   const isIPhone = /iPhone|iPod/i.test(ua);
//   const isIPadUA = /iPad/i.test(ua);

//   // iPadOS often reports Macintosh + touch
//   const isIPadPlatform =
//     ((nav.platform === 'MacIntel') || /Macintosh/i.test(ua)) &&
//     typeof nav.maxTouchPoints === 'number' &&
//     nav.maxTouchPoints > 1;

//   const isIOSorIPadOS = isIPhone || isIPadUA || isIPadPlatform;

//   // Get iOS major version if present; assume >= 12 when unknown but on iOS/iPadOS
//   let iOSMajor = null;
//   const m = ua.match(/OS (\d+)[._](\d+)?/i);
//   if (m) iOSMajor = parseInt(m[1], 10);

//   // Optional hint: rel="ar" support — don't *require* it
//   let relArHint = false;
//   try {
//     const a = document.createElement('a');
//     relArHint = !!(a.relList && a.relList.supports && a.relList.supports('ar'));
//   } catch (_) {}

//   const iOSCapable =
//     isIOSorIPadOS &&
//     // Prefer version check; if unknown (e.g., masked UA), fall back to hint or assume true.
//     ( (iOSMajor ? iOSMajor >= 12 : true) || relArHint );

//   // ---------- Android (Scene Viewer) ----------
//   const isAndroid = /Android/i.test(ua) && !/cros/i.test(uaLower);
//   const isChrome = /Chrome\/\d+/i.test(ua) && !/EdgA|OPR/i.test(ua);
//   const isWebView = /\bwv\b/.test(uaLower) || /Version\/\d+\.\d+/i.test(ua); // Android WebView patterns
//   // Chrome 70+ is a safe baseline for Scene Viewer
//   let chromeMajor = null;
//   const cm = ua.match(/Chrome\/(\d+)/i);
//   if (cm) chromeMajor = parseInt(cm[1], 10);

//   const androidCapable = isAndroid && isChrome && !isWebView && (chromeMajor ? chromeMajor >= 70 : true);

//   return iOSCapable || androidCapable;
// }

// // ---- your original usage, now with the fixed detector ----
// if (!isARCapableMobile()) {
//   $('body').addClass('is-mobile-touch-device');
//   $('.product__info-container').on('click', '.product__xr-button', function () {
//     $('.main-product-gallery .product__xr-button').trigger('click');
//   });
// } else {
//   $('body').removeClass('is-mobile-touch-device');
// }








// function isActualMobileTouchDevice() {
//   const nav = typeof navigator !== 'undefined' ? navigator : {};
//   const ua = (nav.userAgent || '').toLowerCase();

//   // 1) Touch capability (must be true)
//   const hasTouch =
//     (typeof nav.maxTouchPoints === 'number' && nav.maxTouchPoints > 0) ||
//     (typeof window !== 'undefined' &&
//       window.matchMedia &&
//       window.matchMedia('(any-pointer: coarse)').matches);

//   if (!hasTouch) return false;

//   // 2) Prefer User-Agent Client Hints when available (Chrome/Edge)
//   //    This flag is set on mobile form-factors (e.g., Android phones).
//   if (nav.userAgentData && typeof nav.userAgentData.mobile === 'boolean') {
//     // ChromeOS reports mobile=false on tablets/convertibles; that’s fine.
//     if (nav.userAgentData.mobile) return true;
//     // If UA-CH says "not mobile", continue to OS heuristics (covers iOS/Safari).
//   }

//   // 3) OS heuristics (fallback)
//   const isAndroid = ua.includes('android') && !ua.includes('cros'); // exclude ChromeOS
//   const isIPhone = ua.includes('iphone') || ua.includes('ipod');
//   const isIPadUA = ua.includes('ipad');

//   // iPadOS 13+ often reports as "Macintosh" but with touch:
//   const isIPadPlatform =
//     (nav.platform === 'MacIntel' || nav.platform === 'MacPPC' || ua.includes('macintosh')) &&
//     typeof nav.maxTouchPoints === 'number' &&
//     nav.maxTouchPoints > 1;

//   const isIOSorIPadOS = isIPhone || isIPadUA || isIPadPlatform;

//   // Exclude obvious desktops with touch (Windows, desktop Linux, macOS without iPad heuristics)
//   const isWindowsDesktop = ua.includes('windows nt') && !ua.includes('windows phone');
//   const isDesktopLinux = ua.includes('x11') || ua.includes('linux x86_64');
//   const isMacDesktop = ua.includes('macintosh') && !isIPadPlatform;

//   if (isWindowsDesktop || isDesktopLinux || isMacDesktop) {
//     // These can have touch, but we don't want to count them as "mobile devices"
//     return false;
//   }

//   // Final decision: mobile OS + touch
//   return isAndroid || isIOSorIPadOS;
// }

// if (isActualMobileTouchDevice()) {
//   $('body').addClass('is-mobile-touch-device')
//   $('.product__info-container').on('click', '.product__xr-button', function(){
//     $('.main-product-gallery .product__xr-button').trigger('click');
//   });
// } else {
//   $('body').removeClass('is-mobile-touch-device')
// }

// document.addEventListener("DOMContentLoaded", function () {
//   const popup = document.getElementById("ar-popup");
//   const trigger = document.getElementById("ar-popup-trigger");

//   if (!popup || !trigger) return;

//   // Toggle show class when trigger is clicked
//   trigger.addEventListener("click", function (e) {
//     e.stopPropagation(); // prevent the document click handler from firing
//     popup.classList.toggle("show");
//   });

//   // Close popup when clicking outside
//   document.addEventListener("click", function (e) {
//     // If the click is not inside the popup or the trigger
//     if (!popup.contains(e.target) && !trigger.contains(e.target)) {
//       popup.classList.remove("show");
//     }
//   });
// });










function isARCapableMobile() {
  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const ua = nav.userAgent || '';
  const uaLower = ua.toLowerCase();

  // Touch-first gate to avoid desktop touch hardware
  const hasTouch =
    (typeof nav.maxTouchPoints === 'number' && nav.maxTouchPoints > 0) ||
    (typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(any-pointer: coarse)').matches);
  if (!hasTouch) return false;

  // ---------- iOS / iPadOS (Quick Look) ----------
  const isIPhone = /iPhone|iPod/i.test(ua);
  const isIPadUA = /iPad/i.test(ua);

  // iPadOS often reports Macintosh + touch
  const isIPadPlatform =
    ((nav.platform === 'MacIntel') || /Macintosh/i.test(ua)) &&
    typeof nav.maxTouchPoints === 'number' &&
    nav.maxTouchPoints > 1;

  const isIOSorIPadOS = isIPhone || isIPadUA || isIPadPlatform;

  // Get iOS major version if present; assume >= 12 when unknown but on iOS/iPadOS
  let iOSMajor = null;
  const m = ua.match(/OS (\d+)[._](\d+)?/i);
  if (m) iOSMajor = parseInt(m[1], 10);

  // Optional hint: rel="ar" support — don't *require* it
  let relArHint = false;
  try {
    const a = document.createElement('a');
    relArHint = !!(a.relList && a.relList.supports && a.relList.supports('ar'));
  } catch (_) {}

  const iOSCapable =
    isIOSorIPadOS &&
    // Prefer version check; if unknown (e.g., masked UA), fall back to hint or assume true.
    ( (iOSMajor ? iOSMajor >= 12 : true) || relArHint );

  // ---------- Android (Scene Viewer) ----------
  const isAndroid = /Android/i.test(ua) && !/cros/i.test(uaLower);
  const isChrome = /Chrome\/\d+/i.test(ua) && !/EdgA|OPR/i.test(ua);
  const isWebView = /\bwv\b/.test(uaLower) || /Version\/\d+\.\d+/i.test(ua); // Android WebView patterns
  // Chrome 70+ is a safe baseline for Scene Viewer
  let chromeMajor = null;
  const cm = ua.match(/Chrome\/(\d+)/i);
  if (cm) chromeMajor = parseInt(cm[1], 10);

  const androidCapable = isAndroid && isChrome && !isWebView && (chromeMajor ? chromeMajor >= 70 : true);

  return iOSCapable || androidCapable;
}

// ---- your original usage, now with the fixed detector ----
if (isARCapableMobile()) {
  $('body').addClass('is-mobile-touch-device');
} else {
  $('body').removeClass('is-mobile-touch-device');
}

// Desktop AR modal
document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("ar-popup");
  const trigger = document.getElementById("ar-popup-trigger");
  const inner = popup ? popup.querySelector(".desktop-ar-popup-inner") : null;
  const closeBtn = inner ? inner.querySelector("#ar-popup-close") : null;

  if (!popup || !trigger || !inner) return;

  // --- Accessibility baseline ---
  popup.setAttribute("role", "dialog");
  popup.setAttribute("aria-modal", "true");
  popup.setAttribute("aria-hidden", "true");
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-expanded", "false");
  if (!popup.hasAttribute("tabindex")) popup.setAttribute("tabindex", "-1");

  let lastFocusedBeforeOpen = null;

  const focusableSelector =
    'a[href], area[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), details, summary, [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

  function getFocusable() {
    return Array.from(popup.querySelectorAll(focusableSelector)).filter(
      (el) => el.offsetParent !== null || el === popup
    );
  }

  function openModal() {
    if (popup.classList.contains("show")) return;

    lastFocusedBeforeOpen = document.activeElement;

    popup.classList.add("show");

    popup.setAttribute("aria-hidden", "false");
    trigger.setAttribute("aria-expanded", "true");

    const focusables = getFocusable();
    (focusables[0] || popup).focus();

    document.addEventListener("keydown", onKeydown, true);
    popup.addEventListener("click", onPopupClick, true);
  }

  function closeModal() {
    if (!popup.classList.contains("show")) return;

    popup.classList.remove("show");

    popup.setAttribute("aria-hidden", "true");
    trigger.setAttribute("aria-expanded", "false");

    document.removeEventListener("keydown", onKeydown, true);
    popup.removeEventListener("click", onPopupClick, true);

    (lastFocusedBeforeOpen || trigger).focus({ preventScroll: true });
  }

  function onKeydown(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === "Tab") {
      const focusables = getFocusable();
      if (focusables.length === 0) {
        e.preventDefault();
        popup.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function onPopupClick(e) {
    // If click is outside .desktop-ar-popup-inner, close
    if (!e.target.closest(".desktop-ar-popup-inner")) {
      closeModal();
    }
  }

  // Trigger toggle
  trigger.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (popup.classList.contains("show")) {
      closeModal();
    } else {
      openModal();
    }
  });

  // Close button inside inner
  if (closeBtn) {
    closeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      closeModal();
    });
  }
});

(function($) {
  $( document ).ready(function() {

    // Default to Edition panel in Drawer when edition-print buttons are clicked.
    const editionPrintButton = document.querySelectorAll('.edition-print');
    editionPrintButton.forEach(btn => {
      btn.addEventListener('click', function(){
        const authenticityButton = document.getElementById('authenticityButton');
        const authenticityButtonAnchor = authenticityButton.querySelector('a');
        authenticityButtonAnchor.click();
      });
    });

    $(document).on('click', '.leadTimeTrigger', function(e){
      const panelID = $(this).attr('data-drawer-panel');
      const thePanel = document.getElementById(panelID);
      const theLeadTimeDrawer = document.getElementById('leadTimeDrawer');
      if(thePanel){
        $('.lead-time-content').hide();
        thePanel.style.display = 'block';
        theLeadTimeDrawer.classList.add('active');
      }
    });

    $(document).on('click', '#closeLeadTimeDrawer', function(e){
      const theLeadTimeDrawer = document.getElementById('leadTimeDrawer');
      theLeadTimeDrawer.classList.remove('active');
      $('.lead-time-content').hide();

    });

    /*Product Hint*/
    $('.hint-description').appendTo('body')

    $('.hint-block .hint').on({
      mouseenter: function () {
        var dataHint = $(this).data('hint');
        var mouseX = 0, mouseY = 0;
        var xp = 0, yp = 0;

          $(this).mousemove(function(e){
            mouseX = e.pageX ;
            mouseY = e.pageY ;

           $('.hint-description').each(function(){
              if ($(this).data('hint-desc') == dataHint) {

                 $(this).addClass('hint-hovered');
                if ($(this).hasClass('hint-hovered')) {


                  $(this).css({
                  top: mouseY + 20 +'px',
                  left: mouseX - $(this).outerWidth() + 30 + 'px'
                  })
                   var pos = $(this).position(),
                       posX = pos.left;
                  if (posX < 0 || posX == 15 ) {
                    $(this).css('left', '15px');
                 }
              } else {
                  $(this).removeClass('hint-hovered');
                }
              }
            })
          });


      },
      mouseleave: function () {
        $('.hint-description').removeClass('hint-hovered');
      }
    });

    $('.value-prop-item-size').on('click', function(){
      $('.variant_picer-container').addClass('active');
      $('.size-and-more-detail-popup-close-tab-button').removeClass('active');
      $('.size-and-more-detail-popup-close-tab-button.detailsButton').addClass('active');
      $('.size-and-more-detail-tab-item').removeClass('active');
      $('.size-and-more-detail-tab-item.frames-sizes').addClass('active');
    });

    $('.value-prop-item-authenticity').on('click', function(){
      $('.variant_picer-container').addClass('active');
      $('.size-and-more-detail-popup-close-tab-button').removeClass('active');
      $('.size-and-more-detail-popup-close-tab-button.authenticityButton').addClass('active');
      $('.size-and-more-detail-tab-item').removeClass('active');
      $('.size-and-more-detail-tab-item.authenticity-editions').addClass('active');
    });

    $('.value-prop-item-shipping').on('click', function(){
      $('.variant_picer-container').addClass('active');
      $('.size-and-more-detail-popup-close-tab-button').removeClass('active');
      $('.size-and-more-detail-popup-close-tab-button.shippingButton').addClass('active');
      $('.size-and-more-detail-tab-item').removeClass('active');
      $('.size-and-more-detail-tab-item.shipping').addClass('active');
    });

    /*Grid swatches oh hover changing*/
    $('.cb-product-card').each(function(){
      // $(this).find('.cb-swatch-item').data('url')
      $(this).find('.cb-swatch-item').on('mouseenter', function(){
          const imgUrl = $(this).data('url'),
                imgUrlNoSign = $(this).data('url-ns');

          if ($(this).parents('.cb-product-card').find('.card__media').length > 1) {
              $(this).parents('.cb-product-card').find('.card__media').css('background-image', "url("+ imgUrlNoSign +")" )
              $(this).parents('.cb-product-card').find('.card__media:last-child').css('background-image', "url("+ imgUrl +")" )
          } else {
              $(this).parents('.cb-product-card').find('.card__media').css('background-image', "url("+ imgUrl +")" )
          }
      })
      .on('mouseout',function(){
          $(this).parents('.cb-product-card').find('.card__media').css('background-image', "" )
      })
    })

    function changeTheFrameImages($this, option_class){
      if($this && !$this.hasClass('noframe')){
        if ($('.main-product-gallery div:not(.other) .card__media').length > 1 ){
          $('.size-and-more-detail-tab-item-card').find('.size-and-more-img-wrap').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url') + ")");
          $('.main-product-gallery div:not(.other) .card__media.main_product_card_media').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url-ns') + ")");
          $('.main-product-gallery div:not(.other) .card__media.main_product_card_media:last-child').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url') + ")");
          $('.main-product-gallery div:not(.other) .card__media.wall_table_preview').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url-ns') + ")");
          $('.main-product-gallery div:not(.other) .card__media.wall_table_preview:last-child').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url') + ")");
          $('.product-images-zoom-slider .card__media.main_product_card_media').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url-ns') + ")");
          $('.product-images-zoom-slider .card__media.main_product_card_media:last-child').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url') + ")");
          $('.product-images-zoom-slider .card__media.wall_table_preview').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url-ns') + ")");
          $('.product-images-zoom-slider .card__media.wall_table_preview:last-child').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url') + ")");
        } else {
          $('.main-product-gallery div:not(.other) .card__media').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url') + ")");
          $('.product-images-zoom-slider .card__media').css('background-image', "url(" +  $(`.${option_class} #` + $this.attr('for')).attr('data-url') + ")");
        }
      } else {
        if(!$this.hasClass('noframe')){
          $('.size-and-more-detail-tab-item-card').find('.size-and-more-img-wrap').css('background-image', "none");
          $('.main-product-gallery div:not(.other) .card__media.main_product_card_media').css('background-image', "none");
          $('.main-product-gallery div:not(.other) .card__media.main_product_card_media:last-child').css('background-image', "none");
          $('.main-product-gallery div:not(.other) .card__media.wall_table_preview').css('background-image', "none");
          $('.main-product-gallery div:not(.other) .card__media.wall_table_preview:last-child').css('background-image', "none");
          $('.product-images-zoom-slider .card__media.main_product_card_media').css('background-image', "none");
          $('.product-images-zoom-slider .card__media.main_product_card_media:last-child').css('background-image', "none");
          $('.product-images-zoom-slider .card__media.wall_table_preview').css('background-image', "none");
          $('.product-images-zoom-slider .card__media.wall_table_preview:last-child').css('background-image', "none");

          $('.main-product-gallery div:not(.other) .card__media').css('background-image', "none");
          $('.product-images-zoom-slider .card__media').css('background-image', "none");
        }
      }
    }

    //Product page option frames changer - only handle visual updates, not variant selection
    $(document).on('click', '.option-framing label',function(){
      // Add a small delay to let the variant selection complete first
      setTimeout(() => {
        if($(this).closest('.drawer__upsell-mian-content').length) {
          if ($('.drawer__upsell-mian-content div:not(.other) .card__media').length > 1 ){
            $('.size-and-more-detail-tab-item-card').find('.size-and-more-img-wrap').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).attr('data-url') + ")");
            $('.drawer__upsell-mian-content div:not(.other) .card__media.main_product_card_media').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).attr('data-url-ns') + ")");
            $('.drawer__upsell-mian-content div:not(.other) .card__media.main_product_card_media:last-child').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).attr('data-url') + ")");
            $('.drawer__upsell-mian-content div:not(.other) .card__media.wall_table_preview').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).attr('data-url-ns') + ")");
            $('.drawer__upsell-mian-content div:not(.other) .card__media.wall_table_preview:last-child').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).attr('data-url') + ")");
          } else {
            $('.drawer__upsell-mian-content div:not(.other) .card__media').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).attr('data-url') + ")");
          }
        } else {
          // changeTheFrameImages($(this), 'option-framing');
        }
      }, 50);
    });

    $(document).on('click', '.option-frame-style label',function(){
      // Add a small delay to let the variant selection complete first
      setTimeout(() => {
        if($(this).closest('.drawer__upsell-mian-content').length) {
          if ($('.drawer__upsell-mian-content div:not(.other) .card__media').length > 1 ){
            $('.size-and-more-detail-tab-item-card').find('.size-and-more-img-wrap').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).data('url') + ")");
            $('.drawer__upsell-mian-content div:not(.other) .card__media.main_product_card_media').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).data('url-ns') + ")");
            $('.drawer__upsell-mian-content div:not(.other) .card__media.main_product_card_media:last-child').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).data('url') + ")");
            $('.drawer__upsell-mian-content div:not(.other) .card__media.wall_table_preview').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).data('url-ns') + ")");
            $('.drawer__upsell-mian-content div:not(.other) .card__media.wall_table_preview:last-child').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).data('url') + ")");
          } else {
            $('.drawer__upsell-mian-content div:not(.other) .card__media').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).data('url') + ")");
          }
        } else {
          // changeTheFrameImages($(this), 'option-frame-style');
        }
      }, 50);
    });    

    // Update the frame images when clicking frame style options
    // $(document).on('click', '.option-frame-style label',function(){
    //   // If the No Frame option was clicked update the frame image (will always remove the images)
    //   if($(this).hasClass('noframe')){
    //     //$('.option-frame-color').find('.option-label .option-title').text('');
    //     changeTheFrameImages();
    //     //$('.option-frame-color').find('input:checked').prop('checked', false);
        
    //   } else {
    //     // When toggling between No Frame and Frame style options, go back to the currently selected frame color option and images
    //     $('.option-frame-color').find('input:checked+label').trigger('click');
    //   }
    // });

    // Product page option frames changer default without click
    if ($('product-info .option-framing input:checked').length > 0) {
      if ($('.main-product-gallery div:not(.other) .card__media').length > 1 ){
        console.log('>1');
        $('.size-and-more-detail-tab-item-card').find('.size-and-more-img-wrap').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url') + ")");
        $('.main-product-gallery div:not(.other) .card__media.main_product_card_media').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url-ns') + ")");
        $('.main-product-gallery div:not(.other) .card__media.main_product_card_media:last-child').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url') + ")");
        $('.main-product-gallery div:not(.other) .card__media.wall_table_preview').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url-ns') + ")");
        $('.main-product-gallery div:not(.other) .card__media.wall_table_preview:last-child').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url') + ")");
        $('.product-images-zoom-slider div:not(.other) .card__media.main_product_card_media').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url-ns') + ")");
        $('.product-images-zoom-slider div:not(.other) .card__media.main_product_card_media:last-child').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url') + ")");
        $('.product-images-zoom-slider div:not(.other) .card__media.wall_table_preview').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url-ns') + ")");
        $('.product-images-zoom-slider div:not(.other) .card__media.wall_table_preview:last-child').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url') + ")");
      } else {
        console.log('<1');
        $('.size-and-more-detail-tab-item-card').find('.size-and-more-img-wrap').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url') + ")");
        $('.main-product-gallery div:not(.other) .card__media').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url') + ")");
        $('.product-images-zoom-slider div:not(.other) .card__media').css('background-image', "url(" +  $('.product-section .option-framing input:checked').data('url') + ")");
      }
    }

    //Product page option frames size wall preview
    $('.option-print-size label').on('click',function(){
        $('.main-product-gallery .slide-wall-preview').attr('data-frame-size',  $('.option-print-size #' + $(this).attr('for')).data('frame-size'));
    });

    if ($('.option-print-size input:checked').length > 0) {
        $('.main-product-gallery .slide-wall-preview').attr('data-frame-size',  $('.option-print-size input:checked').data('frame-size'));
    }

    //Product page tabs
    if($('.product-tabs-container').length ) {

      if (window.matchMedia("(max-width: 767px)").matches) {
        $('.product-tabs-container .tab-content').each(function(){
          var tabID = $(this).attr('id');
          $(this).insertAfter($(".product-tabs-container .tab-button[aria-controls='"+ tabID + "']"))
        });
      }

      let target = $('.product-tabs-container .tab-button');
      target.on('click', function(){

        $(this).parents('.product-tabs-container').find('.tab-content').hide();
        $(this).parents('.product-tabs-container').find('.tab-button div').html('+');
        const controls = $(this).attr('aria-controls');
        var that = this;

          $('.product-tabs-container .tab-content').each(function(){
            if( controls == $(this).attr('id') ){
              $(this).show();
              $(that).find('div').html('-');

            } else {
              $(this).hide();
            }
          });
      });
    }

    // Page accordions
    if($('.page-tabs-container').length > 0) {

        if (window.matchMedia("(max-width: 767px)").matches) {
            $('.page-tabs-container .tab-content').each(function(){
                var tabID = $(this).attr('id');
                $(this).insertAfter($(".page-tabs-container .tab-button[aria-controls='"+ tabID + "']"))
            });
        }

        let target = $('.page-tabs-container .tab-button');
        target.on('click', function(){

            $(this).parents('.page-tabs-container').find('.tab-content').hide();
            $(this).parents('.page-tabs-container').find('.tab-button div').html('+');
            const controls = $(this).attr('aria-controls');
            var that = this;

            $('.page-tabs-container .tab-content').each(function(){
                if( controls == $(this).attr('id') ){
                    $(this).show();
                    $(that).find('div').html('-');

                } else {
                    $(this).hide();
                }
            });
        });
    }

    if ($('.pswp-gallery')) {
        //Product page main slider
        var main_gallery = $('.pswp-gallery').slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
          fade: false,
          dots: true,
          infinite: false
        });
        window.oldFrameStyle = '';
        //Product page main slider thumbnails
        var thumbnail_gallery = $('.pswp-thumbnails').slick({
          slidesToShow: 7,
          slidesToScroll: 1,
          dots: false,
          arrows: false,
          centerMode : true,
          //infinite: false,
          prevArrow: $('.custom-slider-nav.slider-button--prev'),
          nextArrow: $('.custom-slider-nav.slider-button--next'),
          focusOnSelect : true
        });

        // When the PDP loads initially is the Mini option already selected?
        const hasMini = $('.pdp-carousel-wrap').hasClass('is-mini');

        function isMiniMarked(el) {
          return el.classList.contains('mini-composite') || !!el.querySelector('.mini-composite');
        }
        function isSlideMain(el) {
          return el.classList.contains('slide-main') || !!el.querySelector('.slide-main');
        }

        // Keep rule:
        // - Mini mode: keep slides that are mini-marked OR slide-main
        // - Non-mini:  keep slides that are NOT mini-marked OR slide-main (so slide-main is never filtered out)
        function keepFn(el) {
          return hasMini
            ? (isMiniMarked(el) || isSlideMain(el))
            : (!isMiniMarked(el) || isSlideMain(el));
        }

        // Start the PDP with the correct images filtered in the carousels based on whether selected variant is Mini or not.
        [main_gallery, thumbnail_gallery].forEach(($g) => {
          $g.slick('slickUnfilter');
          $g.slick('slickFilter', function (i, el) { return keepFn(el); });
        });

        $('.pdp-carousel-wrap').removeClass('loading');

        if (window.matchMedia("(max-width: 767px)").matches) {
          $('.pswp-thumbnails').slick('unslick');
        }

        $('.pswp-gallery').on('afterChange', function(event, slick, currentSlide){
          if(currentSlide != 0){
            $('#zoom-button').addClass('disable');
          } else {
            $('#zoom-button').removeClass('disable');
          }
        });

    }
    if ($('.custom-cart-gallery')) {
        //Product page main slider
        $('.custom-cart-gallery').slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
          fade: false,
          asNavFor: '.custom-cart-thumbnails',
          dots: true,
          infinite: false,
          responsive: [
            {
              breakpoint: 767,
              settings: {
                slidesToShow: 1,
                dots: true,
                arrows: false
              }
            }
          ]
        });
        //Product page main slider thumbnails
        $('.custom-cart-thumbnails').slick({
          slidesToShow: 7,
          slidesToScroll: 1,
          asNavFor: '.custom-cart-gallery',
          dots: false,
          arrows: false,
          centerMode : true,
          //infinite: false,
          prevArrow: $('.custom-slider-nav.slider-button--prev'),
          nextArrow: $('.custom-slider-nav.slider-button--next'),
          focusOnSelect : true,
        });

        if (window.matchMedia("(max-width: 767px)").matches) {
          $('.custom-cart-thumbnails').slick('unslick');
        }

        $('.custom-cart-gallery').on('afterChange', function(event, slick, currentSlide){
          if(currentSlide != 0){
            $('#zoom-button').addClass('disable');
          } else {
            $('#zoom-button').removeClass('disable');
          }
        });

    }

    $(document).ready(function(){
      $('.cart-drawer-collection-slider').slick({
          autoplay:false,
          autoplaySpeed:5000,
          arrows:false,
          dots: false,
          infinite: true,
          speed: 300,
          slidesToShow: 1,
          centerMode: true,
          centerPadding: '0px',
          slidesToShow: 1,
          slidesToScroll: 1,
          prevArrow: $('.slider-drawer-button--prev'),  // Target the custom previous button
          nextArrow: $('.slider-drawer-button--next'),  // Target the custom next button
      });
    });

      // Ensure the next and previous buttons work correctly
      $('.slider-drawer-button--prev').on('click', function() {
        $('.cart-drawer-collection-slider').slick('slickPrev');
      });

      $('.slider-drawer-button--next').on('click', function() {
        $('.cart-drawer-collection-slider').slick('slickNext');
      });


      $('.add-to-cart-btn').on('click', function(e) {
        e.preventDefault();
        var productId = $(this).data('product-id');
        var form = $('#add-to-cart-form-' + productId);
        var variantId = form.find('input[name="id"]').val();

        $.ajax({
          type: 'POST',
          url: '/cart/add.js',
          data: { quantity: 1, id: variantId },
          dataType: 'json',
          success: function(response) {
            updateCartItems();
            updateCartBubble();
          },
          error: function(xhr, status, error) {
            console.log('Error adding product to cart:', error);
            alert('Failed to add product to cart.');
          }
        });
      });
    
      function updateCartItems() {
        $.ajax({
          type: 'GET',
          url: '/cart',
          dataType: 'html',
          success: function(data) {
            var updatedCartItems = $(data).find('#CartDrawer-CartItems');
            var updatedCartDiscount = $(data).find('#discountCalc');
            
            $('#CartDrawer-CartItems').html(updatedCartItems.html());
            $('#discountCalc').html(updatedCartDiscount.html());
    
            var updatedTotals = $(data).find('.totals__total-value').html();
            $('.totals__total-value').html(updatedTotals);
          },
          error: function(xhr, status, error) {
            console.log('Error fetching updated cart items:', error);
          }
        });
      }

      function updateCartBubble() {
        $.ajax({
          type: 'GET',
          url: '/cart.js',
          dataType: 'json',
          success: function(cart) {
            var itemCount = cart.item_count;
            var cartBubbleHeader = $('#header-cart-count');
            var cartBubbleDrawer = $('.cart-count-bubble span');
            cartBubbleHeader.text(itemCount);
            cartBubbleDrawer.text(itemCount);
          },
          error: function(xhr, status, error) {
            console.log('Error updating cart bubble:', error);
          }
        });
      }
    
    //Favorite products slider
    if ($('.favorite-products .cb-favorite-slider').length) {
      $('.cb-favorite-slider .collection-list').slick({
        slidesToShow: 4,
        // slidesToScroll: 1,
        dots: false,
        infinite:true,
        centerMode:false,
        arrows: true,
        prevArrow: $('.cb-favorite-slider .slider-button--prev'),
        nextArrow: $('.cb-favorite-slider .slider-button--next'),
        responsive: [
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 1,
              centerMode:true,
            }
          },
          {
            breakpoint: 1079,
            settings: {
              slidesToShow: 2
            }
          },
          {
            breakpoint: 1380,
            settings: {
              slidesToShow: 3
            }
          }
        ]
      });
    }

    if ($('.favorite-products:not(.best-potography) .cb-on-sale-slider').length) {
      var onSaleCarouselTarget = $('.cb-on-sale-slider .collection-list');
      onSaleCarouselTarget.flickity({
        cellAlign: 'left',
        contain: true,
        wrapAround: true,
        draggable: true,
        prevNextButtons: false,
        pageDots: true
      });
      $('.cb-on-sale-slider .slider-button--prev').on('click', function(){
        onSaleCarouselTarget.flickity('previous');
      })
      $('.cb-on-sale-slider .slider-button--next').on('click', function(){
        onSaleCarouselTarget.flickity('next');
      })
    }

    if ($('.cb-two-column-callout-slider.init-slider').length) {
      var calloutTarget = $('.cb-two-column-callout-slider .callout-list');
      calloutTarget.flickity({
        cellAlign: 'left',
        contain: true,
        wrapAround: true,
        draggable: true,
        prevNextButtons: false,
        pageDots: true,
        groupCells: false,
      });
      $('.cb-two-column-callout-slider.init-slider .slider-button--prev').on('click', function(){
        calloutTarget.flickity('previous');
      })
      $('.cb-two-column-callout-slider.init-slider .slider-button--next').on('click', function(){
        calloutTarget.flickity('next');
      })
      calloutTarget.on( 'change.flickity', function( event, index ) {
        var button_index = index + 1
        $('#slidertext-'+button_index).addClass('active').siblings().removeClass('active');
        
      });        
    }


    if($('.favorite-products.best-potography').length) {
      var onSaleCarouselTarget = $('.cb-on-sale-slider .collection-list');
      onSaleCarouselTarget.flickity({
        cellAlign: 'left',
        contain: true,
        wrapAround: true,
        draggable: true,
        prevNextButtons: false,
        pageDots: false
      });
      $('.cb-on-sale-slider .slider-button--prev').on('click', function(){
        onSaleCarouselTarget.flickity('previous');
      })
      $('.cb-on-sale-slider .slider-button--next').on('click', function(){
        onSaleCarouselTarget.flickity('next');
      })

    }

    //Destination search

    $('#destination-search[data-search]').on('keyup', function() {
      let searchVal = $(this).val();
      let filterItems = $('[data-filter-item]');
      let filterListBlock = $('[data-filter-list-block]');
      
      if (searchVal !== '') {
        filterItems.addClass('hidden');
        // $('[data-filter-item][data-filter-name*="' + searchVal.toLowerCase() + '"]').removeClass('hidden');
        filterListBlock.each(function() {
            let block = $(this);
            let matchingItems = block.find('[data-filter-item][data-filter-name*="' + searchVal.toLowerCase() + '"]');
            
            if (matchingItems.length > 0) {
                matchingItems.removeClass('hidden');
                block.removeClass('hidden');
            } else {
                block.addClass('hidden');
            }
        });
      } else {
        filterItems.removeClass('hidden');
        filterListBlock.removeClass('hidden');
      }
    });

    $(document).on('change', '#anti-glare-cart-drawer', function() {
        
        $(this).closest('.drawer__upsell-main').find('.js-cb-framing-swatch-container label').removeClass('pseudo-checked-swatch');

        if (this.checked) {
            $('#anti-glare-cart-drawer').attr('checked', "true");
            $('#anti-glare-cart-drawer').prop('checked', true);

            let selectedFramingSwatch = $(this).closest('.drawer__upsell-main').find('input[type="radio"][name="Framing"]:checked').length ? $(this).closest('.drawer__upsell-main').find('input[type="radio"][name="Framing"]:checked') : $(this).closest('.drawer__upsell-main').find('input[type="radio"][name="Frame Color"]:checked');
            if (selectedFramingSwatch.length === 1) {
                let framingContainer = $(selectedFramingSwatch).parents('.js-cb-framing-swatch-container');

                if (framingContainer.length === 1) {
                    let framingHandle = $(framingContainer).data('framing_swatch');

                    let antiGlareFramingContainer = $(this).closest('.drawer__upsell-main').find('.js-cb-framing-swatch-container[data-framing_swatch="' + framingHandle + ' Anti-Glare' + '"]');
                    if (antiGlareFramingContainer.length === 1) {
                        $(selectedFramingSwatch).removeAttr('checked');
                        $(selectedFramingSwatch).prop('checked', false);

                        $(antiGlareFramingContainer).find('label').click();
                        $(framingContainer).find('label').addClass('pseudo-checked-swatch');
                        
                    }
                }
            }
        } else {
            document.getElementById(`anti-glare-cart-drawer`).removeAttribute('checked');
            $('#anti-glare-cart-drawer').removeAttr('checked');
            $('#anti-glare-cart-drawer').prop('checked', false);

            let selectedFramingSwatch = $(this).closest('.drawer__upsell-main').find('input[type="radio"][name="Framing"]:checked').length ? $(this).closest('.drawer__upsell-main').find('input[type="radio"][name="Framing"]:checked') : $(this).closest('.drawer__upsell-main').find('input[type="radio"][name="Frame Color"]:checked');
            if (selectedFramingSwatch.length === 1) {
                let framingContainer = $(selectedFramingSwatch).parents('.js-cb-framing-swatch-container');

                if (framingContainer.length === 1) {
                    let framingHandle = $(framingContainer).data('framing_swatch');

                    let antiGlareFramingContainer = $(this).closest('.drawer__upsell-main').find('.js-cb-framing-swatch-container[data-framing_swatch="' + framingHandle.replace(' Anti-Glare', '') + '"]');

                    if (antiGlareFramingContainer.length === 1) {
                        $(selectedFramingSwatch).removeAttr('checked');
                        $(selectedFramingSwatch).prop('checked', false);

                        $(antiGlareFramingContainer).find('label').click();
                    }
                }
            }
        }
    });

    $('#anti-glare').change(function() {
      $(this).closest('product-info').find('.js-cb-framing-swatch-container label').removeClass('pseudo-checked-swatch');

      if (this.checked) {
          $(this).attr('checked', "true");
          $(this).prop('checked', true);

          let selectedFramingSwatch = $(this).closest('product-info').find('input[type="radio"][name="Framing"]:checked').length ? $(this).closest('product-info').find('input[type="radio"][name="Framing"]:checked') : $(this).closest('product-info').find('input[type="radio"][name="Frame Color"]:checked');
          
          if (selectedFramingSwatch.length === 1) {
              let framingContainer = $(selectedFramingSwatch).parents('.js-cb-framing-swatch-container');

              console.log('cdebug framingContainer', framingContainer);
              console.log('cdebug selectedFramingSwatch', selectedFramingSwatch);

              if (framingContainer.length === 1) {
                  let framingHandle = $(framingContainer).data('framing_swatch');

                  let antiGlareFramingContainer = $(this).closest('product-info').find('.js-cb-framing-swatch-container[data-framing_swatch="' + framingHandle + ' Anti-Glare' + '"]');
                  if (antiGlareFramingContainer.length === 1) {
                      $(selectedFramingSwatch).removeAttr('checked');
                      $(selectedFramingSwatch).prop('checked', false);

                      $(antiGlareFramingContainer).find('label').click();
                      setTimeout(() => {
                        $(framingContainer).find('label').addClass('pseudo-checked-swatch');
                      }, 0);
                      
                      
                  }
              }
          }
      } else {
          document.getElementById(`anti-glare`).removeAttribute('checked');
          $(this).removeAttr('checked');
          $(this).prop('checked', false);

          let selectedFramingSwatch = $(this).closest('product-info').find('input[type="radio"][name="Framing"]:checked').length ? $(this).closest('product-info').find('input[type="radio"][name="Framing"]:checked').length : $(this).closest('product-info').find('input[type="radio"][name="Frame Color"]:checked');
          if (selectedFramingSwatch.length === 1) {
              let framingContainer = $(selectedFramingSwatch).parents('.js-cb-framing-swatch-container');

              if (framingContainer.length === 1) {
                  let framingHandle = $(framingContainer).data('framing_swatch');

                  let antiGlareFramingContainer = $(this).closest('product-info').find('.js-cb-framing-swatch-container[data-framing_swatch="' + framingHandle.replace(' Anti-Glare', '') + '"]');

                  if (antiGlareFramingContainer.length === 1) {
                      $(selectedFramingSwatch).removeAttr('checked');
                      $(selectedFramingSwatch).prop('checked', false);

                      $(antiGlareFramingContainer).find('label').click();
                  }
              }
          }
      }
    });

    // $('header-menu details').on('mouseover', function() {
    //   console.log('content')
    //   $(this).attr('open', true);
    // }).on('mouseout', function() {
    //   $(this).attr('open', false);
    // });


    $('header-menu details').on('click', function(e) {
      e.preventDefault();

      document.querySelectorAll('header-menu details').forEach(detail => {
        detail.removeAttribute('open');
      });
      
      if (!e.target.classList.contains('mega-menu__content__bg')) {
        $(this).attr('open', true); // open
        $(this).find('[js-mega-menu-content]').first().addClass('open');

        $('[js-navigation-closed]').addClass('active');
      }
    }).on('mouseout', function() {
      //$(this).attr('open', false);
    });

    // Change mega menu dropdown image on link hover
    // This was built even though not intended for this custom theme
    // To enable need to add data-bg-img attribute to links in /header-mega-menu file
    // $('.mega-menu__list ul.list-unstyled a').on('mouseover', function() {
    //     let megamenuImgBlock =  $('.js-dropdown-image-block img');
    //     let megamenuImgBlockContent =  $('.js-dropdown-image .dropdown-image-content');
    //     let hoverImgData = $(this).data('bg-img');

    //     if (megamenuImgBlock.length > 0 && hoverImgData !== undefined) {

    //         if (megamenuImgBlockContent.length > 0) {
    //             $(megamenuImgBlock).attr('src', hoverImgData);
    //             $(megamenuImgBlockContent).addClass('hidden');
    //         }
    //     }
    // }).on('mouseout', function() {
    //     let megamenuImgBlock =  $('.js-dropdown-image-block img');
    //     let megamenuImgBlockContent =  $('.js-dropdown-image .dropdown-image-content');

    //     if (megamenuImgBlock.length > 0) {
    //         if (megamenuImgBlockContent.length > 0) {
    //             $(megamenuImgBlock).attr('src', $(megamenuImgBlock).data('cb-src'));
    //             $(megamenuImgBlockContent).removeClass('hidden');
    //         }
    //     }
    // });

    // page filters LIST
    $('.page-filters-container .page-filters-list .page-filter-category').on('click', function(e) {
        e.preventDefault();
        let searchVal = $(this).data('filter_val');
        let filterItems = $('[data-page-filter-item]');
        $(this).removeClass('active');

        $(this).parents('.page-filters-list').find('.page-filter-category').removeClass('active');
        if (!$(this).hasClass('active')) {
          $(this).addClass('active');
        } 
        if (searchVal !== '' && searchVal.toLowerCase() !== 'all') {
            filterItems.addClass('hidden');
            $(filterItems).each(function () {
                let full_filter_val = $(this).data('page-filters');

                if (full_filter_val.includes(searchVal.toLowerCase())) {
                    $(this).removeClass('hidden');
                }
            });
        } else {
            filterItems.removeClass('hidden');
        }
    });

    // load more blogs
    var currentPage = 1;
    $('#blog-load-more').click(function (e) {
        e.preventDefault();
        currentPage = currentPage + 1
        let nextPageUrl = $(this).attr('data-pag-url');
        let nextUrl = nextPageUrl.concat(currentPage)
        $.ajax({
            url: nextUrl,
            type: 'GET',
            beforeSend: function() {
                //$('#blog-load-more').remove();
            }
        })
        .done(function(data) {
            $('.cb-blog-articles').append($(data).find('.cb-blog-articles').html());
        });
    });
  
    if (window.matchMedia("(min-width: 1280px)").matches) {
      if($('.destination-section').length) {
        $('.search-container').insertAfter('.hero-banner h1:last-child');
      }
    }

    if (window.matchMedia("(min-width: 1280px)").matches) {
        if($('.js-search-section').length) {
            $('.search-container').insertAfter('.hero-banner h1:last-child');
        }
    }

    // gift card validation
    $('.pdp-gift-card form[action="/cart/add"] button[type="submit"]').click(function (e) {
        $('.cb-gc-required').removeClass('error');
        $('.cb-product-card.err-msg').addClass('hidden');
        $('.cb-gc-required').each(function () {
            let val = $(this).find('input').val();
            if (val === '') {
                e.preventDefault();
                $(this).addClass('error');
                $('.cb-product-card.err-msg').removeClass('hidden');
            }
        });
    });

    $('.cb-gc-required input').each(function () {
        $(this).on("blur", function() {
            $('.cb-product-card.err-msg').addClass('hidden');
            $('.cb-gc-required').each(function () {
                let val = $(this).find('input').val();
                if (val === '') {
                    $('.cb-product-card.err-msg').removeClass('hidden');
                }
            });
        });
    });

    // footer newsletter subscribe validation
    $('.footer-block form#email_signup button[type="submit"]').click(function (e) {
        $('.newsletter-tips').addClass('hidden');

        if ($('.footer-block form#email_signup #confirm').prop('checked') === false) {
            e.preventDefault();
            $('.newsletter-tips').removeClass('hidden');
        }
    });

    if ($('.travel-places-slider').length) {

        //custom code
        Flickity.createMethods.push('_createPrevNextCells')

        Flickity.prototype._createPrevNextCells = function () {
            this.on('select', this.setPrevNextCells)
        }

        Flickity.prototype.setPrevNextCells = function () {

            changeSlideClasses(this.previousSlide, 'remove', 'is-previous')
            changeSlideClasses(this.previousPrevSlide, 'remove', 'is-previous-previous')
            changeSlideClasses(this.nextSlide, 'remove', 'is-next')
            changeSlideClasses(this.nextNextSlide, 'remove', 'is-next-next')
            
            if (this.selectedIndex - 1 < 0) {
                this.previousSlide = this.slides[this.slides.length - 1]
                this.previousPrevSlide = this.slides[this.slides.length - 2]
            } else {
                this.previousSlide = this.slides[this.selectedIndex - 1]
                this.previousPrevSlide = this.slides[this.selectedIndex - 2]
            }

            if (this.selectedIndex === 1) {
                this.previousPrevSlide = this.slides[this.slides.length - 1]
            } else {}

            if (this.selectedIndex + 1 === this.slides.length) {
                this.nextSlide = this.slides[0]
                this.nextNextSlide = this.slides[1]
            } else {
                this.nextSlide = this.slides[this.selectedIndex + 1]
                this.nextNextSlide = this.slides[this.selectedIndex + 2]
            }

            if (this.selectedIndex + 2 === this.slides.length) {
                this.nextNextSlide = this.slides[0]
            } else {}

            changeSlideClasses(this.previousSlide, 'add', 'is-previous')
            changeSlideClasses(this.previousPrevSlide, 'add', 'is-previous-previous')
            changeSlideClasses(this.nextSlide, 'add', 'is-next')
            changeSlideClasses(this.nextNextSlide, 'add', 'is-next-next')
        }
        function changeSlideClasses(slide, method, className) {
            if (!slide) {
                return
            }
            slide.getCellElements().forEach(function (cellElem) {
                cellElem.classList[method](className)
            })
        }

        var sl_options = {
          cellAlign: 'left',
          wrapAround: false,
          draggable: true,
          prevNextButtons: false,
          pageDots: false
        }

        if (window.matchMedia("(min-width: 768px)").matches) {
          sl_options.wrapAround = true;
        }
      $('.travel-places-slider').each(function(){
        var travel = $(this);
        travel.flickity(sl_options);

        $(this).parents('.travel-items-container').find('.slider-button--prev').on('click', function(){
          travel.flickity('previous');
        })
        $(this).parents('.travel-items-container').find('.slider-button--next').on('click', function(){
          travel.flickity('next');
        })
        
      })
    }

    // if ($('.cb-auth').length) {
    //   var hash = window.location.hash;
    //   if(hash == '#recover') {
    //     $('#create-account-column').hide();
    //     $('body').addClass('hide-reg');
    //   }else {
    //     $('#create-account-column').show();
    //     $('body').removeClass('hide-reg');
    //   }
    // }

    // $('.zalupa_login').on('click',function(){
    //   var hash = window.location.hash;
    //   if(hash != '#recover') {
    //     $('#create-account-column').hide();
    //     $('body').addClass('hide-reg')
    //   } else {
    //     $('#create-account-column').show();
    //     $('body').removeClass('hide-reg');
    //   }
    // })
    
    if ($('.announcement-bar-section').length && $('.shopify-section-header-sticky').length) {
      $('.announcement-bar-section').prependTo('.shopify-section-header-sticky')
    }

    // Travel Guide Post sliders
    $('.tgi-slider').slick();
    $('.tgi-products').slick();

  });

  setTimeout(function(){

    

    $(".product-images-zoom-slider").find(".product-images-slider.gallery-slider").find(".swiper-slide img").click(function(e) {

      var $swiperSlide = $(this).closest(".swiper-slide");

      // if($(this).closest('.main-view').length > 0 || $(this).closest('.slide-wall-preview').length > 0) {
      //   return;
      // }
  
      if ($swiperSlide.hasClass("swiper-slide-active")) {
          // Get the image source from the clicked image
          var imgSrc = $(this).attr("src");
  
          if (imgSrc) {
              // Show a loading indicator while the image loads
              $(".product-zoom-wrapp").find("img").hide();
              $(".product-zoom-wrapp").css('display', 'flex');
              $(".loading-spinner").show(); // Assuming you have a loading spinner element
  
              // Preload the image
              var img = new Image();
              img.src = imgSrc;
  
              // Once the image is fully loaded, set the source and show it
              img.onload = function() {
                  $(".product-zoom-wrapp").find("img").attr("src", imgSrc);
                  $(".loading-spinner").hide(); // Hide the spinner once the image loads
                  $(".product-zoom-wrapp").find("img").fadeIn(); // Use fadeIn for a smooth transition
                  $("body").css('overflow', 'hidden');
                  update_popup_image(); // Call your function after the image is loaded
              };
          }
      }
  
      e.stopPropagation(); // Prevent the event from bubbling up
  });
  
  

    $(".product-zoom-wrapp").click(function(){
        $(".product-zoom-wrapp").css('display','none');
        $("body").css('overflow','auto');
    });

    function update_popup_image(){
      $(".product-zoom-wrapp").find("img").each(function() {
          var img = $(this);
          var imageElement = img[0]; // Get the DOM element from the jQuery object
      
          // Check if the image has loaded
          if (imageElement.complete) {
            addOrientationClass(img, imageElement);
          } else {
            // If the image hasn't loaded yet, use the load event
            img.on('load', function() {
              addOrientationClass(img, imageElement);
            });
          }
        });
      }

      function addOrientationClass(img, imageElement) {
        if (imageElement.naturalWidth >= imageElement.naturalHeight) {
          img.addClass('horizontal');
            // console.log("The image is horizontal, class added: 'horizontal'"+imageElement.naturalHeight+'==='+imageElement.naturalWidth);
          } else if (imageElement.naturalWidth < imageElement.naturalHeight) {
            img.addClass('vertical');
            // console.log("The image is vertical, class added: 'vertical'"+imageElement.naturalHeight+'==='+imageElement.naturalWidth);
          } else {
            img.addClass('square');
            // console.log("The image is square, class added: 'square'");
          }
        }
  }, 2000);

})(jQuery)

$(document).on('click', function (){
  if($('.variant_picer-container').hasClass('active')) {
    $('body').css({ overflow : 'hidden'});
  }else if(!$('.variant_picer-container').hasClass('active')) {
    $('body').css({ overflow : 'scroll'});
  }
})

$(document).ready(function(){
  $('.size-and-more-detail-popup-close-tab-button a').on('click', function (event) {
    event.preventDefault();
    $('.size-and-more-detail-popup-close-tab-button').removeClass('active');
    $('.size-and-more-detail-tab-item').removeClass('active');

    $(this).parent().addClass('active')
    $(`.size-and-more-detail-tab-item.${$(this).attr('target')}`).addClass('active');
  });
})

// Related Products Section Script Start
new Swiper('.related-products-list-wrapper', {
  slidesPerView: 3.8,
  spaceBetween: 64,
  pagination: {
    clickable: true,
    el: ".swiper-pagination",
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints : {
    990 : {
        slidesPerView: 3.85,
        spaceBetween: 65,
    },
    650 : {
        slidesPerView : 3,
        spaceBetween : 40,
    },
    500 : {
        slidesPerView : 2.5,
        spaceBetween : 20,
    },
    320 : {
        slidesPerView: 1.2,
        spaceBetween: 30,
    },
  },
})
// Related Products Section Script End 

// Related Products Section Script Start
new Swiper('.images-banner-item-wrapper', {
  slidesPerView: 4,
  spaceBetween: 16,
  breakpoints : {
    990 : {
        slidesPerView: 4,
    },
    650 : {
        slidesPerView : 3.5,
    },
    500 : {
        slidesPerView : 3,
    },
    320 : {
        slidesPerView: 2.2,
    },
  },
})
// Related Products Section Script End 

// begin drawer filter search function
document.addEventListener("DOMContentLoaded", function() {
  var filterSearchInput = document.querySelectorAll(".gm-filter-search-container input");

  filterSearchInput.forEach(searchIn => {
    searchIn.addEventListener("keyup", function(event) {
      var filterItems = this.closest(".mobile-facets__submenu").querySelectorAll(".mobile-facets__item");
      console.log("Enter Text", this.value);
      const in_txt = this.value.toLowerCase();
      filterItems.forEach(item => {
        item.classList.remove("is-hidden");
      });
      if(in_txt != "") {
        filterItems.forEach(item => {
          const item_text = item.querySelector(".facet-checkbox__text").innerText.toLowerCase();
          if(item_text.indexOf(in_txt) == -1) {
            // console.log("search result", item_text.indexOf(in_txt));
            item.classList.add("is-hidden");
          }
        });
      }
    });
  });

  // const pro_cnt = new DOMParser().parseFromString(html, 'text/html').getElementById('ProductGridContainer').getAttribute("data-pro-cnt");
  // document.querySelector(".mobile-drawer-filter-result-count").innerHTML = "(" + pro_cnt + ")";
});

window.addEventListener("load", function() {
  const searchParams = new URLSearchParams(window.location.search);

  // Remove filter-related params (those starting with 'filter.')
  const sort_type = searchParams.get("sort_by");

  // console.log("sort_type", sort_type);

  if(sort_type) {
    document.querySelector(".gm-sort-accordion input.mobile-facets__checkbox[data-sort-type='" + sort_type + "']").checked = true;
  }  
});