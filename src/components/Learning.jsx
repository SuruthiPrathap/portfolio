import Reveal from './Reveal'
import { learning } from '../data/data'

function Learning() {
  return (
    <section id="learning" className="learning">
      <div className="split">
        <Reveal className="split-head">
          <p className="label">Currently learning</p>
          <h2>What I'm <em>exploring</em></h2>
        </Reveal>

        <ul className="learning-list">
          {learning.map((item, index) => (
            <Reveal as="li" key={item.title} className="learning-item">
              <span className="learning-num">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.note}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Learning