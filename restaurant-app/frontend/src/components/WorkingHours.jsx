import { useEffect, useState } from "react";
import Scallop from "./Scallop.jsx";

// Index follows Date.getDay(): 0 = Sunday
const hours = [
  { day: "Sunday", open: 12, close: 20 },
  { day: "Monday", closed: true },
  { day: "Tuesday", open: 11, close: 22 },
  { day: "Wednesday", open: 11, close: 22 },
  { day: "Thursday", open: 11, close: 22 },
  { day: "Friday", open: 11, close: 22 },
  { day: "Saturday", open: 11, close: 22 },
];
const order = [1, 2, 3, 4, 5, 6, 0]; // show Monday first

const fmt = (h) => `${String(h).padStart(2, "0")}:00`;

export default function WorkingHours() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const today = now.getDay();
  const t = hours[today];
  const hourNow = now.getHours() + now.getMinutes() / 60;
  const openNow = !t.closed && hourNow >= t.open && hourNow < t.close;

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <h1>Our Hours</h1>
          <p>
            <span className={`status ${openNow ? "is-open" : "is-closed"}`}>
              <i /> {openNow ? "Open now" : "Closed now"}
            </span>
            {openNow
              ? ` We close today at ${fmt(t.close)}.`
              : t.closed
              ? " We are closed all day today."
              : ` Today we are open ${fmt(t.open)} to ${fmt(t.close)}.`}
          </p>
        </div>
        <Scallop />
      </header>

      <section className="wrap section">
        <div className="board">
          {order.map((i) => {
            const h = hours[i];
            const isToday = i === today;
            return (
              <div key={h.day} className={`row ${isToday ? "today" : ""} ${h.closed ? "off" : ""}`}>
                <div className="day">
                  {h.day}
                  {isToday && <span className="chip">Today</span>}
                </div>
                <div className="track" aria-hidden="true">
                  {!h.closed && (
                    <span className="fill" style={{ left: `${(h.open / 24) * 100}%`, width: `${((h.close - h.open) / 24) * 100}%` }} />
                  )}
                </div>
                <div className="time">
                  {h.closed ? "Closed" : (<><b>Open</b> {fmt(h.open)} <span className="dash">–</span> <b>Close</b> {fmt(h.close)}</>)}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
