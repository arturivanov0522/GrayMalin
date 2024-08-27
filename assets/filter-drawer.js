class FilterDrawer extends HTMLElement {
  constructor() {
    super();
    this.detailsContainer = this.querySelector('.filter-drawer-details');
    this.trigger = document.getElementById('ModalFilterTrigger');
    this.overlay = this.querySelector('.modal-overlay');

    this.detailsContainer.addEventListener('keyup', (event) => event.code.toUpperCase() === 'ESCAPE' && this.close());
    this.trigger.addEventListener('click', this.open.bind(this));    
    this.overlay.addEventListener('click', this.close.bind(this));

    if (this.querySelector('button[type="button"]') !== null) {
      this.querySelector('button[type="button"]').addEventListener('click', this.close.bind(this));
    }    
  }

  open(event) {        
    this.detailsContainer.removeAttribute('hidden');
    this.detailsContainer.classList.add('drawer--active');            
    document.body.classList.add('overflow-hidden');        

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

    trapFocus(
      this.detailsContainer.querySelector('[tabindex="-1"]'),
      this.detailsContainer.querySelector('input:not([type="hidden"])')
    );
  }

  close(focusToggle = true) {
    removeTrapFocus(focusToggle ? this.summaryToggle : null);
    this.detailsContainer.classList.remove('drawer--active');
    this.detailsContainer.setAttribute('hidden', '');    
    document.body.classList.remove('overflow-hidden');
  }
}

customElements.define('filter-drawer', FilterDrawer);
