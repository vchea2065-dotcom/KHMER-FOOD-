import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';
import { useState } from 'react';
import { copy } from '../i18n/translations';
import type { Language } from '../types/restaurant';

const RESTAURANT_COORDS = { lat: 11.5594, lng: 104.9317 };
const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function RestaurantMarker({ lang }: { lang: Language }) {
  const t = copy[lang];
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={RESTAURANT_COORDS}
        title={t.contact.mapCardTitle}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#8B1E24" borderColor="#C8A45D" glyphColor="#F8F3E9" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={250} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-[#171717]">
            <p className="font-serif text-base font-semibold text-[#8B1E24]">
              {t.contact.mapCardTitle}
            </p>
            <p className="mt-0.5 text-xs text-[#171717]/75">{t.contact.mapCardSubtitle}</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=11.5594,104.9317"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8B1E24] underline"
            >
              <span>{t.contact.directionsBtn}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function FindUsSection({ lang }: { lang: Language }) {
  const t = copy[lang];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F8F3E9] text-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8B1E24]">
            {t.contact.eyebrow}
          </p>
          <h2
            className="mt-2 font-serif font-semibold text-[#171717]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base text-[#171717]/75 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Panel */}
          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-xl p-7 sm:p-9 border border-[#C8A45D]/25 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#8B1E24] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                    {t.contact.addressLabel}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#171717] leading-relaxed">
                    {t.contact.addressValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#8B1E24] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#171717]">
                    {t.contact.hoursValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#8B1E24] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                    {t.contact.phoneLabel}
                  </p>
                  <a
                    href="tel:+85523998420"
                    className="mt-1 inline-block font-mono text-sm sm:text-base font-medium text-[#171717] hover:text-[#8B1E24] transition-colors"
                  >
                    {t.contact.phoneValue}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-[#171717]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="https://t.me/sovannaphum_kitchen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F3E9] hover:bg-[#EFE6D5] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#8B1E24] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/55">
                      {t.contact.telegramLabel}
                    </p>
                    <p className="text-sm font-medium text-[#171717] truncate">
                      @sovannaphum_kitchen
                    </p>
                  </div>
                </a>

                <a
                  href="https://facebook.com/sovannaphum.khmer.kitchen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F3E9] hover:bg-[#EFE6D5] transition-colors"
                >
                  <Share2 className="w-5 h-5 text-[#8B1E24] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/55">
                      {t.contact.facebookLabel}
                    </p>
                    <p className="text-sm font-medium text-[#171717] truncate">
                      Sovannaphum Kitchen
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=11.5594,104.9317"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 w-full py-3 min-h-[44px] bg-[#171717] hover:bg-[#2b2b2b] text-[#F8F3E9] text-xs font-semibold uppercase tracking-[0.14em] rounded-md transition-colors"
            >
              <span>{t.contact.directionsBtn}</span>
              <ExternalLink className="w-4 h-4 text-[#C8A45D]" />
            </a>
          </div>

          {/* Interactive Google Map */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#C8A45D]/30 bg-[#171717] h-[420px] lg:h-auto lg:min-h-[480px] relative">
            {MAPS_API_KEY ? (
              <APIProvider
                apiKey={MAPS_API_KEY}
                language={lang === 'km' ? 'km' : 'en'}
                region="KH"
              >
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  defaultCenter={RESTAURANT_COORDS}
                  defaultZoom={16}
                  gestureHandling="cooperative"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  style={{ width: '100%', height: '100%' }}
                >
                  <RestaurantMarker lang={lang} />
                </GoogleMap>
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#F8F3E9]">
                <MapPin className="w-10 h-10 text-[#C8A45D] mb-3" />
                <p className="font-serif text-2xl font-semibold">{t.contact.mapCardTitle}</p>
                <p className="mt-2 text-sm text-[#F8F3E9]/75 max-w-sm">
                  {t.contact.addressValue}
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=11.5594,104.9317"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 px-5 py-2.5 bg-[#8B1E24] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider rounded-md"
                >
                  {t.contact.directionsBtn}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
