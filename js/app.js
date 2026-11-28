(function(){'use strict';
/* ---------- Menú desplegable (patrón "disclosure") ---------- */
document.querySelectorAll('button.sub-btn').forEach(function(btn){
  var panel=document.getElementById(btn.getAttribute('aria-controls'));
  function cerrar(volverFoco){btn.setAttribute('aria-expanded','false');panel.classList.remove('abierto');if(volverFoco)btn.focus();}
  btn.addEventListener('click',function(){
    var abierto=btn.getAttribute('aria-expanded')==='true';
    document.querySelectorAll('button.sub-btn[aria-expanded="true"]').forEach(function(o){if(o!==btn){o.click();}});
    btn.setAttribute('aria-expanded',String(!abierto));panel.classList.toggle('abierto',!abierto);
  });
  panel.addEventListener('keydown',function(e){if(e.key==='Escape'){cerrar(true);}});
  btn.parentNode.addEventListener('focusout',function(e){if(!btn.parentNode.contains(e.relatedTarget)){cerrar(false);}});
});

/* ---------- Carrusel accesible ---------- */
document.querySelectorAll('[data-carrusel]').forEach(function(c){
  var slides=[].slice.call(c.querySelectorAll('.slide')),i=0,timer=null;
  var viewport=c.querySelector('.slides'),btnPlay=c.querySelector('[data-play]'),cuenta=c.querySelector('.cuenta');
  function mostrar(n){i=(n+slides.length)%slides.length;
    slides.forEach(function(s,k){s.hidden=k!==i;});
    cuenta.textContent='Imagen '+(i+1)+' de '+slides.length;}
  function play(){timer=setInterval(function(){mostrar(i+1);},6000);viewport.setAttribute('aria-live','off');btnPlay.textContent='Pausar rotación';btnPlay.setAttribute('aria-pressed','true');}
  function pause(){clearInterval(timer);timer=null;viewport.setAttribute('aria-live','polite');btnPlay.textContent='Iniciar rotación automática';btnPlay.setAttribute('aria-pressed','false');}
  c.querySelector('[data-prev]').addEventListener('click',function(){mostrar(i-1);});
  c.querySelector('[data-next]').addEventListener('click',function(){mostrar(i+1);});
  btnPlay.addEventListener('click',function(){timer?pause():play();});
  c.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){mostrar(i-1);}if(e.key==='ArrowRight'){mostrar(i+1);}});
  mostrar(0);pause();   /* por defecto SIN movimiento automático (WCAG 2.2.2); el usuario decide */
});

/* ---------- Acordeón ---------- */
document.querySelectorAll('.acordeon button[aria-controls]').forEach(function(b){
  b.addEventListener('click',function(){
    var ab=b.getAttribute('aria-expanded')==='true';
    b.setAttribute('aria-expanded',String(!ab));
    document.getElementById(b.getAttribute('aria-controls')).hidden=ab;
  });
});

/* ---------- Validación accesible de formularios ---------- */
document.querySelectorAll('form[data-validar]').forEach(function(f){
  var resumen=f.querySelector('.resumen-errores'),exito=f.querySelector('.exito');
  function limpiar(){resumen.hidden=true;resumen.innerHTML='';exito.hidden=true;
    f.querySelectorAll('.error').forEach(function(e){e.remove();});
    f.querySelectorAll('[aria-invalid]').forEach(function(c){c.removeAttribute('aria-invalid');
      var d=(c.getAttribute('aria-describedby')||'').split(' ').filter(function(x){return x&&x.indexOf('-err')<0;}).join(' ');
      d?c.setAttribute('aria-describedby',d):c.removeAttribute('aria-describedby');});}
  function mensaje(c){
    var v=(c.value||'').trim(),n=c.dataset.nombre;
    if(c.type==='checkbox'&&!c.checked){return 'Debe '+n+'.';}
    if(c.required&&c.type!=='checkbox'&&!v){return 'Complete el campo «'+n+'».';}
    if(c.type==='email'&&v&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){return 'El correo debe tener el formato nombre@dominio.com.';}
    if(c.dataset.patron&&v&&!new RegExp(c.dataset.patron).test(v)){return c.dataset.msg;}
    return '';}
  f.addEventListener('submit',function(e){
    e.preventDefault();limpiar();var errs=[];
    f.querySelectorAll('input,select,textarea').forEach(function(c){
      if(c.type==='radio')return;
      var m=mensaje(c);if(!m)return;
      var id=c.id+'-err',p=document.createElement('p');p.id=id;p.className='error';p.textContent=m;
      c.setAttribute('aria-invalid','true');
      c.setAttribute('aria-describedby',((c.getAttribute('aria-describedby')||'')+' '+id).trim());
      c.closest('.campo,.opcion').appendChild(p);errs.push({id:c.id,m:m});});
    var grupo=f.querySelector('fieldset[data-requerido]');
    if(grupo&&!grupo.querySelector('input:checked')){
      var r=grupo.querySelector('input'),p=document.createElement('p');p.id='grupo-err';p.className='error';
      p.textContent='Elija una opción de «'+grupo.querySelector('legend').textContent+'».';grupo.appendChild(p);
      errs.push({id:r.id,m:p.textContent});}
    if(errs.length){
      resumen.hidden=false;
      resumen.innerHTML='<h2 style="margin-top:0;font-size:1.2rem">Hay '+errs.length+(errs.length>1?' errores':' error')+' en el formulario</h2><ul></ul>';
      errs.forEach(function(x){var li=document.createElement('li'),a=document.createElement('a');a.href='#'+x.id;a.textContent=x.m;
        a.addEventListener('click',function(ev){ev.preventDefault();document.getElementById(x.id).focus();});li.appendChild(a);resumen.querySelector('ul').appendChild(li);});
      resumen.focus();
    }else{exito.hidden=false;exito.focus();f.reset();}
  });
});
})();
