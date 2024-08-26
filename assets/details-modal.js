class DetailsModal extends HTMLElement {
  constructor() {
    super();
    this.detailsContainer = this.querySelector('details');
    this.summaryToggle = this.querySelector('summary');

    this.detailsContainer.addEventListener('keyup', (event) => event.code.toUpperCase() === 'ESCAPE' && this.close());
    this.summaryToggle.addEventListener('click', this.onSummaryClick.bind(this));

    if (this.querySelector('button[type="button"]') !== null) {
      this.querySelector('button[type="button"]').addEventListener('click', this.close.bind(this));
    }

    this.summaryToggle.setAttribute('role', 'button');
  }

  isOpen() {
    return this.detailsContainer.hasAttribute('open');
  }

  onSummaryClick(event) {
    event.preventDefault();
    event.target.closest('details').hasAttribute('open') ? this.close() : this.open(event);
  }

  onBodyClick(event) {
    if (!event.target.classList.contains('mobile-facets__checkbox')) {
      if (!this.contains(event.target) || event.target.classList.contains('modal-overlay')) this.close(false);
    } else {
      let label = event.target.parentElement;
      let labelReal = document.querySelector('.js-collection-modal-content [for="'+ label.getAttribute('for') + '"]');

      if (!labelReal.classList.contains('active')) {
        labelReal.classList.add('active');
        labelReal.querySelector('input').setAttribute('checked', true);
      } else {
        labelReal.classList.remove('active');
        labelReal.querySelector('input').removeAttribute('checked');
      }
    }
  }

  open(event) {
    this.onBodyClickEvent = this.onBodyClickEvent || this.onBodyClick.bind(this);
    event.target.closest('details').setAttribute('open', true);
    document.body.addEventListener('click', this.onBodyClickEvent);
    document.body.classList.add('overflow-hidden');

    const isCollectionFilter = this.classList.contains('js-collection-modal-block');
    if (isCollectionFilter) {
      const filterBarEl = this.querySelector('.js-collection-modal-content');
      const filterFooterEl = this.querySelector('.js-mobile-facets__footer');

      if (filterBarEl !== null && filterFooterEl !== null) {
        const filterBarElSizes = filterBarEl.getBoundingClientRect();
        const filterFooterElSizes = filterFooterEl.getBoundingClientRect();

        let diff = filterBarElSizes.top + filterFooterElSizes.height;

        filterBarEl.style.setProperty('height', 'calc(100vh - ' + diff + 'px)');
      }
    }    

    const submenus = this.querySelectorAll('.mobile-facets__list');

    submenus.forEach(submenu => {
      if (submenu.querySelectorAll('li').length > 10) {        
        const showMoreBtn = document.createElement('li')
          showMoreBtn.textContent = 'Show More';
          showMoreBtn.classList.add('show-more-button', 'filter-title');
        submenu.appendChild(showMoreBtn);
        submenu.classList.add('submenu-collapsible');                

        showMoreBtn.addEventListener('click', function() {
          submenu.classList.toggle('submenu-opened')
          showMoreBtn.textContent = 'Show Less';
          if (submenu.classList.contains('submenu-opened')) {            
            showMoreBtn.textContent = 'Show Less';
          } else {            
            showMoreBtn.textContent = 'Show More';
          }
        });
      }
    })

    // var showMore = $('<li/>',{
    //   text: 'Show More',
    //   class: 'show-more-button filter-title'
    // });

    // $(this).find('.mobile-facets__submenu').each(function(){
    //     if ($(this).find('li').length > 9) {
    //       var collapseHeight = 0;
    //       var maxHeight = 'auto';
    //       var elementsToShow = 11;
    //       var isMobile = false;

    //       showMore.insertAfter($(this).find('li:last-child'));
    //       $(this).addClass('submenu-collapsible');

    //       if (window.matchMedia("(max-width: 1279px)").matches) {
    //           elementsToShow = 6;
    //           isMobile = true;
    //           maxHeight = 0;
    //       } else {
    //           isMobile = false
    //       }

    //       $(this).find('li').each(function(i,k){
    //         if (i < elementsToShow) {
    //             collapseHeight = collapseHeight + $(this).innerHeight();
    //         }
    //         if (isMobile == true) {
    //           maxHeight = maxHeight + $(this).innerHeight() / 2;
    //         }
    //       })
    //       if (isMobile == true) {
    //         maxHeight = '100%';
    //       } else {
    //           maxHeight = '100%';
    //       }
          

    //       $(this).find('.show-more-button').on('click',function(){
    //         console.log('click', $(this).closest('.submenu-collapsible'))
    //         $(this).closest('.submenu-collapsible').addClass('submenu-opened')
    //         // $(this).parents('.facets-layout-list').css('height', maxHeight);

    //         if (!$(this).closest('.submenu-collapsible').hasClass('submenu-opened')) {
    //           $(this).closest('.submenu-collapsible').addClass('submenu-opened')
    //           $(this).closest('.facets-layout-list').css('height', maxHeight);
    //           $(this).text('Show Less');
    //         } else {
    //           $(this).closest('.submenu-collapsible').removeClass('submenu-opened')
    //           $(this).closest('ul').css('height',collapseHeight + 'px')
    //           $(this).text('Show More');
    //         }
    //       })
    //     }
    // })


    trapFocus(
      this.detailsContainer.querySelector('[tabindex="-1"]'),
      this.detailsContainer.querySelector('input:not([type="hidden"])')
    );
  }

  close(focusToggle = true) {
    removeTrapFocus(focusToggle ? this.summaryToggle : null);
    this.detailsContainer.removeAttribute('open');
    document.body.removeEventListener('click', this.onBodyClickEvent);
    document.body.classList.remove('overflow-hidden');
  }
}

customElements.define('details-modal', DetailsModal);
