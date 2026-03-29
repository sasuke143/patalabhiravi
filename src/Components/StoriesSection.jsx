import "./StoriesSection.css";

export default function StoriesSection() {
  return (
    <div className="container">

      {/* LEFT - 80% */}
      <div className="latest">

        <div className="ribbon">Latest</div>

        {/* Story 1 */}
        <div className="story">
          <img src="https://picsum.photos/300/200" />
          <div className="content">
            <h3>The Haunted Night</h3>
            <p>Strange whispers echoed through the dark forest...</p>
            <button>Read More</button>
          </div>
        </div>

        {/* Story 2 (reverse) */}
        <div className="story reverse">
          <img src="https://picsum.photos/300/201" />
          <div className="content">
            <h3>The Forgotten Ritual</h3>
            <p>An ancient ritual that should never be performed again...</p>
            <button>Read More</button>
          </div>
        </div>

        {/* Story 3 */}
        <div className="story">
          <img src="https://picsum.photos/300/202" />
          <div className="content">
            <h3>Midnight Visitor</h3>
            <p>Someone knocks at your door at 3AM… but no one is there.</p>
            <button>Read More</button>
          </div>
        </div>

        {/* Story 4 (reverse again for pattern) */}
<div className="story reverse">
  <img src="https://picsum.photos/300/203" />
  <div className="content">
    <h3>The Silent Corridor</h3>
    <p>A place where footsteps echo… even when you stand still.</p>
    <button>Read More</button>
  </div>
</div>

      </div>


      {/* RIGHT - 20% */}
      <div className="top">

  <div className="ribbon">Top Stories</div>

  <div className="top-list">

    {[...Array(10)].map((_, i) => (
      <div className="top-item" key={i}>
        <span className="rank">{i + 1}</span>
        <img src={`https://picsum.photos/80/${80 + i}`} />
        <p>Top horror story {i + 1}</p>
      </div>
    ))}

  </div>

</div>

    </div>
  );
}