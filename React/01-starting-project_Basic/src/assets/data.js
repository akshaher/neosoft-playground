

   let content= [
    {
      "name": "Java",
      "desc": "A syntax extension for JavaScript that looks similar to XML or HTML.",
      "img": "src/assets/config.png"
    },
    {
      "name": "Go",
      "desc": "Reusable pieces of UI that can be nested, managed, and handled separately.",
      "img": "src/assets/components.png"
    },
    {
      "name": "Netcore",
      "desc": "Short for 'properties', props are a way of passing data from parent to child components.",
      "img": "src/assets/jsx-ui.png"
    }
  ]


  export default content;


  export const EXAMPLE_DATA={
    component:{
      title: "Component",
      desc: "Reusable pieces of UI that can be nested, managed, and handled separately.",
      code: `function Welcome(props) {
        return <h1>Hello, {props.name}</h1>`
    },
     JSX:{
      title: "JSX",
      desc: "Reusable anaged, and handled separately.",
      code: `function Welcome(props) {
        return <h1>Hello, {props.name}</h1>`
    },
     props:{
      title: "Props",
      desc: "Reusable pieces of UI that can be ned separately.",
      code: `function Welcome(props) {
        return <h1>Hello, {props.name}</h1>`
    },
     state:{
      title: "State",
      desc: "Reusable pieces of UI that can be nested, managed, and handled separately.",
      code: `function Welcome(props) {
        return <h1>Hello, {props.name}</h1>`
    },

  }