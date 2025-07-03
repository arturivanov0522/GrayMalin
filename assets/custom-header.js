document.addEventListener('DOMContentLoaded', () => {
  const fNavs = document.querySelectorAll('.mega-menu__content-link');
  const menuContents = document.querySelectorAll('[js-mega-menu-content]');
  const hasClass = 'mega-menu__content-link__has-child';
  const menuItems = document.querySelectorAll('.custom-header__menulist .menu-list .mega-menu .header__menu-item');

  const menuContent1 = document.querySelectorAll('.mega-menu__content--1');
  const menuContent2 = document.querySelectorAll('.mega-menu__content--2');

  //init
  menuItems.forEach(menu => {
    menu.addEventListener('mouseover', () => {

      fNavs.forEach(nav => {
        nav.classList.remove('active');
      });

      menuContent1.forEach(content => {
        content.classList.add('hide');
      });

      menuContent2.forEach(content => {
        content.classList.add('hide');
      });
    })
  });

  fNavs.forEach(nav => {
    nav.addEventListener('click', (e) => {
      e.preventDefault();
      const linkHandle = nav.getAttribute('data-link-handle');
      const contentIdx = nav.getAttribute('data-index');

      fNavs.forEach(rmNav => {
        rmNav.classList.remove('active');
      });

      nav.classList.add('active');

      menuContent2.forEach(content => {
        content.classList.add('hide');
      });

      if (nav.classList.contains(hasClass)) {
        menuContents.forEach(content => {
          const menuIdx = content.getAttribute('data-index');
          if (menuIdx === contentIdx) {
            content.classList.remove('hide');

            const childContents = content.querySelectorAll('.mega-menu__content-child');
            childContents.forEach(childContent => {
              if (childContent.getAttribute('data-link-handle') === linkHandle) {
                childContent.classList.remove('hide');
              } else {
                childContent.classList.add('hide');
              }
            });
          }
        });
      } else {
        window.location.href = nav.href;
      }
    });
  });

  // menu evetns
  const sMenuItems = document.querySelectorAll('[js-second-menu-item]');
  sMenuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const handle = item.getAttribute('data-collection-id');
      fetch(`/collections/${handle}/products.json?limit=5`)
      .then(response => response.json())
      .then(data => {
        console.log(data.products); // array of product objects
        const products = data.products;
        if (products.length > 0) {
          const collection_title = item.getAttribute('data-link-title');
          
          let productHtml = `<div class="product-list"><div class="product-list__slick" id="nav-slick">`;
          products.forEach((product, index) => {
            const image = product.images[0].src;
            const title = product.title;

            productHtml += `
              <div class="product-item" data-title="${title}">
                <a href="${product.url}">
                  <img src="${image}" alt="${title}"/>
                </a>
              </div>
            `;
          });
          productHtml += `
            </div>
            <div class="product-list__bottom">
              <p class="product-list__bottom-title">${products[0].title}</p>
              <p>${collection_title}</p>

              <a href="/collections/${handle}" class="product-list__bottom-link">
                View Full Collection
              </a>
            </div>
          `;
          productHtml += '</div>';

          menuContents.forEach(menuContent => {
            if (menuContent.getAttribute('data-index') == '2') {
              menuContent.classList.remove('hide');

              menuContent.innerHTML = productHtml;
              initSlick();
            }
          });
        } else {
          window.location.href = item.href;
        }
      });
    })
  });


  // mobile menu

  const childItems = document.querySelectorAll('[js-childlink-title] ');
  const lastContents = document.querySelectorAll('[js-mobile-menu-last-content]');
  const subMenus = document.querySelectorAll('[js-mobile-submenu]');
  const backBtns = document.querySelectorAll('[js-mobile-menu-last-back]');

  childItems.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      subMenus.forEach(menu => {
        menu.classList.add('remove');
      });

      const handle = btn.getAttribute('data-handle');
      lastContents.forEach(content => {
        const lastHandle = content.getAttribute('data-handle');
        if (lastHandle === handle) {
          content.classList.remove('hide');
          content.parentNode.classList.add('active');
        } else {
          content.classList.add('hide');
        }
      });
    })
  });

  backBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      if (btn.closest('.menu-drawer__inner-submenu--last').classList.contains('active')) {
        btn.closest('.menu-drawer__inner-submenu--last').classList.remove('active');
      }

      subMenus.forEach(menu => {
        if (menu.classList.contains('remove')) {
          console.log('exist')
          menu.classList.remove('remove');
        }
      });
    })
  });
})

function initSlick() {
  $('#nav-slick').slick({
    autoplay: false,
    autoplaySpeed: 5000,
    arrows: true,
    dots: true,
    infinite: true,
    slidesToShow: 1,
    centerMode: true,
    centerPadding: '0px',
    slidesToScroll: 1,
    prevArrow: `<button class="slick-prev slick-arrow" aria-label="Previous" type="button" style="">
      <svg width="7" height="14" viewBox="0 0 7 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.08333 12.875L0.75 6.875L6.08333 0.875" stroke="#3E4856" stroke-linecap="round"/>
      </svg>
    </button>`,
    nextArrow: `<button class="slick-next slick-arrow" aria-label="Next" type="button" style="">
      <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.41667 0.875L6.75 6.875L1.41667 12.875" stroke="#3E4856" stroke-linecap="round"/>
      </svg>
    </button>`
  });

  $('#nav-slick').on('afterChange', function(event, slick, currentSlide){
    console.log('Slide changed to:', currentSlide);
    const productItems = document.querySelectorAll('.product-list__slick .product-item');
    const productTitle = document.querySelector('.product-list__bottom-title');

    productItems.forEach((item, index) => {
      if (index === currentSlide) {
        const title = item.getAttribute('data-title');

        if (productTitle) {
          productTitle.innerHTML = title;
        }
      }
    });
  });
}