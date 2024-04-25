(function($) {
$( document ).ready(function() {
    console.log( "ready!" );


    $('.cb-product-card').each(function(){
        console.log($(this))
        // $(this).find('.cb-swatch-item').data('url')
        $(this).find('.cb-swatch-item').on('mouseenter', function(){
            const imgUrl = $(this).data('url');
            console.log(imgUrl)
            $(this).parents('.cb-product-card').find('.card__media').css('background-image', "url("+ imgUrl +")" )
        })
        // .on('mouseout',function(){
        //     $(this).parents('.cb-product-card').find('.card__media').style('background-image', "-" )
        // })
    })
});
})(jQuery)