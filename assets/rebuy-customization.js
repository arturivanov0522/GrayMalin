function initSlider() {
    //Product page option frames changer
    $('.option-framing label').on('click',function(){
        $('.main-product-gallery div:not(.other) .card__media').css('background-image', "url(" +  $('.option-framing #' + $(this).attr('for')).data('url') + ")");
    });
    if ($('.option-framing input:checked').length > 0) {
        $('.main-product-gallery div:not(.other) .card__media').css('background-image', "url(" +  $('.option-framing input:checked').data('url') + ")");
    }

    //Product page option frames size wall preview
    $('.option-print-size label').on('click',function(){
        $('.main-product-gallery .slide-wall-preview').attr('data-frame-size',  $('.option-print-size #' + $(this).attr('for')).data('frame-size'));
    });
    if ($('.option-print-size input:checked').length > 0) {
        $('.main-product-gallery .slide-wall-preview').attr('data-frame-size',  $('.option-print-size input:checked').data('frame-size'));
    }

    if ($('.main-product-gallery').length > 0) {
      setTimeout(function(){
        //Product page main slider
        $('.main-product-gallery').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            fade: false, 
            dots: true,           
            responsive: [
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1,
                        dots: true
                    }
                }
            ]
        });
        
      }, 50);
    }

    $('#anti-glare').change(function() {
        $('.js-cb-framing-swatch-container label').removeClass('pseudo-checked-swatch');

        if (this.checked) {
            $('#anti-glare').attr('checked', "true");
            $('#anti-glare').prop('checked', true);

            let selectedFramingSwatch = $('input[type="radio"][name="Framing"]:checked');
            if (selectedFramingSwatch.length === 1) {
                let framingContainer = $(selectedFramingSwatch).parents('.js-cb-framing-swatch-container');

                if (framingContainer.length === 1) {
                    let framingHandle = $(framingContainer).data('framing_swatch');

                    let antiGlareFramingContainer = $('.js-cb-framing-swatch-container[data-framing_swatch="' + framingHandle + ' Anti-Glare' + '"]');
                    if (antiGlareFramingContainer.length === 1) {
                        $(selectedFramingSwatch).removeAttr('checked');
                        $(selectedFramingSwatch).prop('checked', false);

                        $(antiGlareFramingContainer).find('label').click();
                        $(framingContainer).find('label').addClass('pseudo-checked-swatch');
                    }
                }
            }
        } else {
            document.getElementById(`anti-glare`).removeAttribute('checked');
            $('#anti-glare').removeAttr('checked');
            $('#anti-glare').prop('checked', false);

            let selectedFramingSwatch = $('input[type="radio"][name="Framing"]:checked');
            if (selectedFramingSwatch.length === 1) {
                let framingContainer = $(selectedFramingSwatch).parents('.js-cb-framing-swatch-container');

                if (framingContainer.length === 1) {
                    let framingHandle = $(framingContainer).data('framing_swatch');

                    let antiGlareFramingContainer = $('.js-cb-framing-swatch-container[data-framing_swatch="' + framingHandle.replace(' Anti-Glare', '') + '"]');

                    if (antiGlareFramingContainer.length === 1) {
                        $(selectedFramingSwatch).removeAttr('checked');
                        $(selectedFramingSwatch).prop('checked', false);

                        $(antiGlareFramingContainer).find('label').click();
                    }
                }
            }
        }
    });
}


function cartDrawerQuickView(productHandle) {
    const upsellMainContent = document.querySelector('.drawer__upsell-main');
    const scrollingContent = document.querySelector('.drawer__inner');
    const currentItemHandle = upsellMainContent.dataset.handle;
    if(productHandle === currentItemHandle) {
        scrollingContent.classList.add('active');
    } else {
        fetch(`/products/${productHandle}?view=card-upsell`)
            .then((response) => response.text())
            .then((responseText) => {
            const responseHTML = new DOMParser().parseFromString(responseText, 'text/html');
            console.log(responseHTML);
            
            upsellMainContent.innerHTML = responseHTML.querySelector('.drawer__upsell-main').innerHTML;
            scrollingContent.classList.add('active');
            upsellMainContent.setAttribute('data-handle', productHandle);


            })
            .finally(() => {
                setTimeout(initSlider(), 100);
            
            });    
    }
}