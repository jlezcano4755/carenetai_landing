
const picker=document.querySelector('#scenario'), controls=document.querySelector('.chooser');
if(picker&&controls){const cards=[...document.querySelectorAll('details.example')];const show=()=>{for(const card of cards){const selected=card.id===picker.value;card.hidden=!selected;if(selected)card.open=true;}document.querySelector('#selection-status').textContent='Mostrando: '+picker.selectedOptions[0].textContent;};picker.addEventListener('change',show);controls.hidden=false;show();}
