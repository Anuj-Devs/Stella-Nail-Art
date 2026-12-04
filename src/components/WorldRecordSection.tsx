import { Award } from "lucide-react";
import worldRecordVideo from "@/assets/owner-world-record.mp4";

const WorldRecordSection = () => (
  <section id="world-record" className="world-record-section py-20 md:py-28">
    <div className="container mx-auto px-4">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-[297px] rounded-3xl border border-gold/30 bg-card p-2 shadow-2xl">
          <video
            className="mx-auto aspect-[9/16] max-h-[500px] max-w-[281px] w-full rounded-2xl object-contain"
            controls
            playsInline
            preload="metadata"
            aria-label="Stella Nail Studio owner's world record thank-you video"
          >
            <source src={worldRecordVideo} type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>

        <div>
          <p className="mb-3 text-sm font-body font-semibold uppercase tracking-[0.2em] text-gold">
            A proud moment
          </p>
          <h2 className="mb-6 text-3xl font-display font-bold text-foreground md:text-4xl">
            A World Record, Made Possible Together
          </h2>
          <p className="font-body leading-relaxed text-muted-foreground">
            The owner of Stella Nail Studio achieved a world record through dedication and creativity.
            This video is a heartfelt thank-you to everyone who supported the record attempt.
          </p>
          <p className="mt-5 inline-block rounded-lg border-l-4 border-gold bg-card px-4 py-3 font-display text-lg font-bold text-gold md:text-xl">
            222 Nail Arts{" "}
            <span className="font-body font-semibold text-foreground">completed in 24 hours</span>
          </p>

          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blush-light">
              <Award className="h-6 w-6 text-gold" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display font-bold text-foreground">World Record Achievement</p>
              <p className="mt-1 text-sm font-body text-muted-foreground">A milestone for Stella Nail Studio</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WorldRecordSection;
