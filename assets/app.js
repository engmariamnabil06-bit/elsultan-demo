document.querySelectorAll('.grade-tabs button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('.grade-tabs button').forEach(function(x){x.classList.remove('on')});
    b.classList.add('on');
    document.querySelectorAll('.station').forEach(function(s){s.classList.toggle('on',s.dataset.grade===b.dataset.grade)});
  });
});
document.querySelectorAll('.map .pin').forEach(function(p){
  p.addEventListener('click',function(){
    document.querySelectorAll('.map .pin').forEach(function(x){x.classList.remove('on')});
    p.classList.add('on');
  });
});
document.querySelectorAll('.fc').forEach(function(c){
  c.addEventListener('click',function(){c.classList.toggle('open')});
});
document.querySelectorAll('[data-model]').forEach(function(b){
  b.addEventListener('click',function(){
    var m=document.getElementById(b.dataset.model);
    m.classList.toggle('show');
    b.textContent=m.classList.contains('show')?'اخفي الإجابة':'اعرض الإجابة النموذجية';
  });
});
