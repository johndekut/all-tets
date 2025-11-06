const grandParent = document.querySelector('.grandparent');
const parent = document.querySelector('.parent');
const child = document.querySelector('.child');

grandParent.addEventListener('click', (e) =>{
  console.log("grandparent")
})
parent.addEventListener('click', (e) =>{
  console.log("parent")
})
child.addEventListener('click', (e) =>{
  console.log("child")
}, {capture:true})

document.addEventListener('click', e =>{
  console.log("document");
})