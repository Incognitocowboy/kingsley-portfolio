import { experience } from '../data/content';

export default function Experience() {
  return (
    <section id="tour">
      <div className="sec-head reveal"><span className="num">02</span><h2>Experience</h2><p>Where I've worked and studied.</p></div>
      <ul className="tour reveal">
        {experience.map((j) => (
          <li key={j.title + j.from}>
            <div className="date">{j.from}<small>{j.to}</small></div>
            <div className="city">
              {j.title}<small>{j.org}</small>
              {j.points && <ul className="points">{j.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
            </div>
            <span className={`tag${j.current ? ' sold' : ''}`}>{j.tag}</span>
            {j.url
              ? <a className="btn chip" href={j.url} target="_blank" rel="noopener">Visit ↗</a>
              : <span aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </section>
  );
}
