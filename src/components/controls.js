export function createControlsMarkup() {
  return `
    <div class="ui-controls" id="ui-controls">
      <button
        type="button"
        class="stage-btn stage-btn--replay"
        id="btn-replay"
        aria-label="Replay birthday performance"
      >
        <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        <span>Replay</span>
      </button>

      <button
        type="button"
        class="stage-btn stage-btn--audio"
        id="btn-audio"
        aria-label="Play gentle background music"
        aria-pressed="false"
      >
        <svg class="btn-icon btn-icon--muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="22" y1="9" x2="16" y2="15" />
          <line x1="16" y1="9" x2="22" y2="15" />
        </svg>
        <svg class="btn-icon btn-icon--playing" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
        <span class="audio-label">Music</span>
      </button>
    </div>
  `;
}
