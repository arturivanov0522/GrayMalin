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
            
            });    
    }
}