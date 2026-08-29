export class HideOverlay {
    constructor() {
        this.startOverlayPage = document.getElementById('start-overlay');
        this.mainContent = document.getElementById('main-content');
    }

    hideOverlay() {
        this.startOverlayPage.classList.add('hide');
        this.mainContent.classList.remove('hide');
    }
}