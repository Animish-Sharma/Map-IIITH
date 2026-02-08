// EventModal Component for Phaser Game
// No React needed - vanilla JavaScript DOM manipulation

class EventModal {
    constructor(scene) {
        this.scene = scene;
        this.isVisible = false;
        this.currentLocation = null;
        this.container = null;
        this.createModal();
    }

    createModal() {
        // Create the modal container
        this.container = document.createElement('div');
        this.container.id = 'event-modal-container';
        this.container.className = 'event-modal-container hidden';

        // Create blur backdrop
        const backdrop = document.createElement('div');
        backdrop.className = 'event-modal-backdrop';
        backdrop.onclick = () => this.hide();

        // Create modal content
        const modal = document.createElement('div');
        modal.className = 'event-modal';

        // Modal header
        const header = document.createElement('div');
        header.className = 'event-modal-header';

        const title = document.createElement('h2');
        title.id = 'event-modal-title';
        title.textContent = 'Events';

        const closeBtn = document.createElement('button');
        closeBtn.className = 'event-modal-close';
        closeBtn.innerHTML = '✕';
        closeBtn.onclick = () => this.hide();

        header.appendChild(title);
        header.appendChild(closeBtn);

        // Location info
        const locationInfo = document.createElement('div');
        locationInfo.className = 'event-modal-location';
        locationInfo.id = 'event-modal-location';

        // Events list
        const eventsList = document.createElement('div');
        eventsList.className = 'event-modal-events';
        eventsList.id = 'event-modal-events';

        // Footer
        const footer = document.createElement('div');
        footer.className = 'event-modal-footer';
        footer.innerHTML = '🪩 Click outside or press ESC to close 🎉';

        modal.appendChild(header);
        modal.appendChild(locationInfo);
        modal.appendChild(eventsList);
        modal.appendChild(footer);

        this.container.appendChild(backdrop);
        this.container.appendChild(modal);

        document.body.appendChild(this.container);

        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isVisible) {
                this.hide();
            }
        });
    }

    show(locationData) {
        if (!locationData) return;

        this.currentLocation = locationData;
        this.isVisible = true;

        // Update title
        document.getElementById('event-modal-title').textContent = locationData.title || 'Events';

        // Update location info
        const locationInfo = document.getElementById('event-modal-location');
        locationInfo.innerHTML = `
            <p class="location-description">${locationData.description || ''}</p>
        `;

        // Update events list
        const eventsList = document.getElementById('event-modal-events');
        eventsList.innerHTML = '';

        if (locationData.events && locationData.events.length > 0) {
            const eventsTitle = document.createElement('h3');
            eventsTitle.textContent = `🎪 Upcoming Events (${locationData.events.length})`;
            eventsTitle.className = 'events-section-title';
            eventsList.appendChild(eventsTitle);

            locationData.events.forEach((event, index) => {
                const eventCard = document.createElement('div');
                eventCard.className = 'event-card';
                eventCard.style.animationDelay = `${index * 0.1}s`;

                eventCard.innerHTML = `
                    <div class="event-header">
                        <span class="event-icon">${event.icon || '🎉'}</span>
                        <h4 class="event-name">${event.name}</h4>
                    </div>
                    <div class="event-details">
                        <p class="event-time">
                            <span class="detail-icon">🕐</span>
                            ${event.time}
                        </p>
                        <p class="event-date">
                            <span class="detail-icon">📅</span>
                            ${event.date}
                        </p>
                    </div>
                    <p class="event-description">${event.description}</p>
                    ${event.registrationLink ?
                        `<a href="${event.registrationLink}" target="_blank" class="event-register-btn">
                            Register Now ✨
                        </a>` :
                        '<div class="event-coming-soon">Registration opening soon!</div>'
                    }
                `;

                eventsList.appendChild(eventCard);
            });
        } else {
            const noEvents = document.createElement('div');
            noEvents.className = 'no-events';
            noEvents.innerHTML = `
                <div class="no-events-icon">🎪</div>
                <p>No events scheduled at this location yet.</p>
                <p class="no-events-subtitle">Check back later for updates!</p>
            `;
            eventsList.appendChild(noEvents);
        }

        // Show modal with animation
        this.container.classList.remove('hidden');
        setTimeout(() => {
            this.container.classList.add('visible');
        }, 10);

        // Pause the game
        if (this.scene && this.scene.scene) {
            this.scene.scene.pause();
        }
    }

    hide() {
        this.isVisible = false;
        this.container.classList.remove('visible');

        setTimeout(() => {
            this.container.classList.add('hidden');
        }, 300);

        // Resume the game
        if (this.scene && this.scene.scene) {
            this.scene.scene.resume();
        }
    }

    destroy() {
        if (this.container && this.container.parentNode) {
            this.container.parentNode.removeChild(this.container);
        }
    }
}

export default EventModal;
