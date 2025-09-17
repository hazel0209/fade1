$(function () {
  let total = $(".panel li").length; // .panel li의 갯수를 total이라는 변수로 지정
  console.log(total); // 변수 total 콘솔 출력

  let i = 0; // 순서가 될 변수 지정, 초기의 순서 지정

  let stop; // 함수 바깥의 변수 설정 ==> 전역변수. start 안에 stop이 포함되어 있으므로 전역변수의 영역에서는 start보다 먼저 표기되어야 한다

  start(); // 함수 호출

  function fade() {
    $(".panel li").fadeOut();
    $(".panel li").eq(i).fadeIn();
    $(".navi li").removeClass("on");
    $(".navi li").eq(i).addClass("on");
  }

  function start() {
    stop = setInterval(function () {
      if (i == total - 1) {
        i = 0; // 순서가 마지막에 다다르면 다시 첫번째로 돌아감
      } else {
        i++; // 그 외의 경우 다음 순서로 하나씩 이동
      }
      fade();
    }, 3000);
  } // 함수에 대한 정의

  $(".next").on("click", function () {
    clearInterval(stop); //클릭 시 모든 순차적인 움직임을 중단
    if (i == total - 1) {
      i = 0;
    } else {
      i++;
    }
    fade();
    start(); //움직임을 다시 재개함
  });

  $(".prev").on("click", function () {
    clearInterval(stop);
    if (i == 0) {
      i = total - 1; // 순서가 맨 처음으로 다다르면 그 다음에는 다시 맨 끝으로 이동함
    } else {
      i--; // 그 외의 경우 이전 순서로 하나씩 이동
    }
    fade();
    start();
  });

  $(".navi li").on("click", function () {
    let i = $(this).index(); // .navi li의 순서를 나타내는 변수를 별도로 지정 (a.k.a. 특정 함수 안에서만 사용 가능한 것 ==> 지역변수라고 한다)

    clearInterval(stop);
    $(".panel li").fadeOut(500);
    $(".panel li").eq(i).fadeIn(500);
    $(".navi li").removeClass("on");
    $(this).addClass("on");
    start();
  });
});
