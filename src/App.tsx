import {useEffect, useState} from 'react';
import {CoupleSummaryModal} from './components/CoupleSummaryModal';
import {DressCodeAndDetails} from './components/DressCodeAndDetails';
import {Footer} from './components/Footer';
import {GalleryAndGift} from './components/GalleryAndGift';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {PaletteBar} from './components/PaletteBar';
import {RsvpSection} from './components/RsvpSection';
import {StorySection} from './components/StorySection';
import {VenuesAndProgram} from './components/VenuesAndProgram';
import {VintageEnvelopeOpening} from './components/VintageEnvelopeOpening';
import type {PaletteId, RsvpEntry} from './data/weddingData';

const STORAGE_RSVP_KEY = 'boda_acuarela_rsvps_v1';
const STORAGE_PALETTE_KEY = 'boda_acuarela_palette_v1';

function loadInitialRsvps(): RsvpEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_RSVP_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialPalette(): PaletteId {
  try {
    const raw = window.localStorage.getItem(STORAGE_PALETTE_KEY);
    if (raw === 'azul' || raw === 'rosa' || raw === 'esmeralda' || raw === 'beige') {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'azul';
}

export default function App() {
  const [palette, setPalette] = useState<PaletteId>(loadInitialPalette);
  const [rsvps, setRsvps] = useState<RsvpEntry[]>(loadInitialRsvps);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [revealActive, setRevealActive] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    try {
      window.localStorage.setItem(STORAGE_PALETTE_KEY, palette);
    } catch {
      // ignore storage errors
    }
  }, [palette]);

  const handleSaveRsvp = (entry: RsvpEntry) => {
    setRsvps((prev) => {
      const next = [entry, ...prev];
      try {
        window.localStorage.setItem(STORAGE_RSVP_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleClearRsvps = () => {
    setRsvps([]);
    try {
      window.localStorage.removeItem(STORAGE_RSVP_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const handleRevealStart = () => {
    setRevealActive(true);
  };

  const handleEnvelopeOpened = () => {
    setShowEnvelope(false);
  };

  const handleReplayEnvelope = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
    setRevealActive(false);
    setShowEnvelope(true);
  };

  return (
    <div className="min-h-screen bg-[var(--paper-bg)] text-[var(--ink-primary)] selection:bg-[var(--wash-primary-soft)]">
      {showEnvelope ? (
        <VintageEnvelopeOpening
          onRevealStart={handleRevealStart}
          onOpened={handleEnvelopeOpened}
        />
      ) : null}
      <Header />
      <main>
        <HeroSection
          revealActive={revealActive}
          onReplayEnvelope={handleReplayEnvelope}
        />
        <PaletteBar activePalette={palette} onChange={setPalette} />
        <StorySection />
        <VenuesAndProgram />
        <DressCodeAndDetails />
        <GalleryAndGift />
        <RsvpSection onSaveRsvp={handleSaveRsvp} />
      </main>
      <Footer rsvpCount={rsvps.length} onOpenSummary={() => setSummaryOpen(true)} />
      <CoupleSummaryModal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        entries={rsvps}
        onClearAll={handleClearRsvps}
      />
    </div>
  );
}
