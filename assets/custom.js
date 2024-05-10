(function($) {
$( document ).ready(function() {
    console.log( "ready!" );
/*Hint*/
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

/*Grid swatches*/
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
        // .on('mouseout',function(){
        //     $(this).parents('.cb-product-card').find('.card__media').style('background-image', "-" )
        // })
    })

    $('.main-product-gallery').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        fade: false,
        asNavFor: '.main-thubnails'
      });
      $('.main-thubnails').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        asNavFor: '.main-product-gallery',
        dots: false,
        centerMode: false,
        focusOnSelect: true
      });

    //   $('.main-product-gallery .slide-wall-preview img').on('click',function(){
    //     $(this).insertAfter('body');
    //     $(this).data('action','zoom');
    //     $(this).trigger('click');
    //  })
});
})(jQuery)