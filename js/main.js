// Hero: satellite tiles whose cloud cover clears once on load
(function(){
  var scene=document.getElementById('scene');
  var colors=['#2f6b4f','#3f8a5f','#6c9a4a','#b7a45a','#4a7f8c','#2c5f73','#7a8f5a','#9c7f4c'];
  for(var i=0;i<32;i++){
    var t=document.createElement('div');t.className='tile';
    t.style.setProperty('--c',colors[(i*5+(i>>3)*3)%colors.length]);
    t.style.setProperty('--d',(Math.random()*1.4).toFixed(2)+'s');
    scene.appendChild(t);
  }
  requestAnimationFrame(function(){setTimeout(function(){scene.classList.add('clear')},300)});
})();

// Projects: render from data/projects.js and filter by category
(function(){
  var grid=document.getElementById('grid'),box=document.getElementById('filters');
  var cats=['All'].concat(Array.from(new Set(PROJECTS.map(function(p){return p.category}))));
  function render(cat){
    grid.innerHTML='';
    PROJECTS.filter(function(p){return cat==='All'||p.category===cat}).forEach(function(p){
      var c=document.createElement('article');c.className='card';
      var h='<span class="cat"></span><h3></h3><p></p><ul class="stack"></ul>';
      c.innerHTML=h;
      c.querySelector('.cat').textContent=p.category;
      c.querySelector('h3').textContent=p.name;
      c.querySelector('p').textContent=p.summary;
      p.stack.forEach(function(s){var li=document.createElement('li');li.textContent=s;c.querySelector('.stack').appendChild(li)});
      if(p.link){var a=document.createElement('a');a.href=p.link;a.textContent=p.linkLabel||'View project';a.target='_blank';a.rel='noopener';c.appendChild(a)}
      grid.appendChild(c);
    });
  }
  cats.forEach(function(cat,i){
    var b=document.createElement('button');b.textContent=cat;b.setAttribute('aria-pressed',i===0);
    b.onclick=function(){box.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});render(cat)};
    box.appendChild(b);
  });
  render('All');
})();
