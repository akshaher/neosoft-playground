import content from "../assets/data";
import CoreConcept from "./CoreConcept";

export default function CoreConcepts() {
  return (
    <section>
      <main>
        <h2>Time to get started!</h2>
      </main>
      <ul>
        {content.map((item) => {
          return <CoreConcept key={item.name} {...item} />;
        })}
      </ul>
    </section>
  );
}
