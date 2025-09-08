//Create element using JS
// const h1 = document.createElement('h1');
// h1.innerText = "Hello Coder Army";
// h1.style.backgroundColor = "skyblue";
// h1.style.fontSize = "30px";
// h1.style.color = "black";

// const h2 = document.createElement('h1');
// h2.innerText = "We started React.";
// h2.style.backgroundColor = "grey";
// h2.style.fontSize = "30px";
// h2.style.color = "black";

// const root =document.getElementById('root');
// root.append(h1);
// root.append(h2);

//Creation of React(Object)
// const React = {
//     createElement : function(tag,styles,data){
//         const element = document.createElement(tag);
//         element.innerText = data;

//         for(let key in styles){
//             element.style[key] = styles[key];
//         }

//         return element;
//     }
// }
// //Creation of ReactDOM(Object)
// const ReactDOM = {
//     render: function(element,root){
//         root.append(element);
//     }
    
// }

// const h1 = React.createElement('h1',{fontsize:"30px",backgroundColor:"skyblue",color:"black"},"Hello Coder Army!");
// const h2 = React.createElement('h1',{fontsize:"25px",backgroundColor:"grey",color:"black"},"We started React");

// ReactDOM.render(h1,document.getElementById('root'));
// ReactDOM.render(h2,document.getElementById('root'));


const element = React.createElement("h1",{id:"first",className:"root1",style:{backgroundColor:"skyblue"} },"Hello Coder Army!");
//React17
// ReactDOM.render(element,document.getElementById('root'));
const element2 = React.createElement("h2",{id:"second",className:"root1",style:{backgroundColor:"skyblue"} },"react started");
const div1 = React.createElement("div",{},[element,element2]);


const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
Reactroot.render(div1);