import Accordion from "./components/Accordion";

import savannaImg from './assets/african-savanna.jpg';
import amazonImg from './assets/amazon-river.jpg';
import caribbeanImg from './assets/caribbean-beach.jpg';
import desertImg from './assets/desert-dunes.jpg';
import forestImg from './assets/forest-waterfall.jpg';
import SearchableList from "./components/SearchableList";

const PLACES = [
  {
    id: 'african-savanna',
    image: savannaImg,
    title: 'African Savanna',
    description: 'Experience the beauty of nature.',
  },
  {
    id: 'amazon-river',
    image: amazonImg,
    title: 'Amazon River',
    description: 'Get to know the largest river in the world.',
  },
  {
    id: 'caribbean-beach',
    image: caribbeanImg,
    title: 'Caribbean Beach',
    description: 'Enjoy the sun and the beach.',
  },
  {
    id: 'desert-dunes',
    image: desertImg,
    title: 'Desert Dunes',
    description: 'Discover the desert life.',
  },
  {
    id: 'forest-waterfall',
    image: forestImg,
    title: 'Forest Waterfall',
    description: 'Listen to the sound of the water.',
  },
];


function App() {
  return <main>
   <section>
    <h2>Why work with us ?</h2>
    <Accordion className="accordion">
      <Accordion.Item  id="experience" className="accordion-item" title="We got 20 years of experience">
        <article>
          <p>You can&apos;t go worng with us.</p>
          <p>We are in the buisness of planning highly individual vacation trips for more than 20 years.</p>
        </article>
      </Accordion.Item>

      <Accordion.Item className="accordion-item" title="We're working with local guides.">
        <article>
          <p>We are not doing this along from our office.</p>
          <p>Instead, we are working with local guides to ensure a safe and pleasant Vacation.</p>
        </article>
      </Accordion.Item>
    </Accordion>
   </section>
   <section>
    <SearchableList places={PLACES}></SearchableList>
   </section>
  </main>
}

export default App;
