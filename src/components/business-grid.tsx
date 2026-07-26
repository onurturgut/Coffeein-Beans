const businesses = ["Partner Coffee", "Partner Hotel", "Partner Restaurant", "Partner Office", "Partner Bakery", "Partner Resort"];

export function BusinessGrid() {
  const track = [...businesses, ...businesses];
  return (
    <section className="businesses section" id="businesses" data-theme="light">
      <div className="shell">
        <div className="sectionHead"><div><p className="kicker dark" data-reveal="label">05 — Çalıştığımız işletmeler</p><h2 data-reveal="heading">Kahvemizin yer aldığı<br/>işletmeler.</h2></div><p data-reveal="paragraph">Bu prototip logoları gerçek işletme logolarıyla değiştirilecektir.</p></div>
      </div>
      <div className="marquee reveal" aria-hidden="true">
        <div className="marqueeTrack">
          {track.map((name, index) => {
            const initial = name.split(" ")[1]?.charAt(0) ?? name.charAt(0);
            return (
              <div className="marqueeItem" key={`${name}-${index}`}>
                <span className="marqueeLogo">{initial}</span>
                <span>{name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
