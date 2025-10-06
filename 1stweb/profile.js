const loading = document.querySelector(".loading")
window.onload = () => {
  setTimeout(function () {
    loading.style.display = "none" ;
  },1500);
};


$(function(){
   var topBtn=$('#page_top');
   topBtn.hide();
     
   //ボタンの表示設定
   $(window).scroll(function(){
     if($(this).scrollTop()>80){
       // 画面を80pxスクロールしたら、ボタンを表示する
       topBtn.fadeIn();
     }else{
       // 画面が80pxより上なら、ボタンを表示しない
       topBtn.fadeOut();
     }
   });
   
   // ボタンをクリックしたら、スクロールして上に戻る
   topBtn.click(function(){
     $('body,html').animate({
     scrollTop: 0},500);
     return false;
   });
   
   });


  window.addEventListener('scroll',function(){
    // スクロール量を取得
    const scroll = window.scrollY;
    // 画面の高さを取得
    const windowHeight = window.innerHeight;
    // すべての.boxを取得
    const boxes = document.querySelectorAll('.box');
    
    boxes.forEach(function(box) {
      // boxまでの高さを取得
      const distanceToBox = box.offsetTop;
      // 下記条件が成り立つときだけboxにis-activeクラスを付与する
      if(scroll + windowHeight > distanceToBox) {
        box.classList.add('is-active');
      }
    });
  });
  