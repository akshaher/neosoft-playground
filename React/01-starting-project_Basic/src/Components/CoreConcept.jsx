export default function CoreConcept(props){
     
    
    return (
    <li>
      <h3>{props.name}</h3>
      <h5>{props.desc}</h5>
      <img src={props.img} alt={props.name} />
    </li>
  );
}