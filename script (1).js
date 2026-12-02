document.querySelectorAll('.add').forEach(b=>b.addEventListener('click',()=>{b.textContent='Added ✓';
b.classList.add('done');
setTimeout(()=>{b.textContent='Add to Cart';
b.classList.remove('done')},1500)}));
