import { MutedLoopVideo } from "./MutedLoopVideo";

export function HeroDiagram() {
  return (
    <div className="hero-media">
      <div className="hero-media-frame">
        <MutedLoopVideo
          src="/media/loops/hero.mp4"
          poster="/media/loops/hero.jpg"
          label="Реальная съёмка монтажа дренажа на объектах ПРОДРЕНАЖ.РФ"
          className="hero-video"
          priority
        />
        <div className="hero-media-caption">
          <span className="hero-media-dot" />
          <span>Реальные объекты · Краснодар и Адыгея</span>
        </div>
      </div>
    </div>
  );
}
