const toggle = document.querySelector(".toggle");
const gnb = document.querySelector(".gnb");

toggle.addEventListener("click", (e) => {
  e.preventDefault();
  // console.log(getComputedStyle(gnb).maxHeight);
  const gnbHt = getComputedStyle(gnb).maxHeight;
  if(gnbHt === "0px"){
    gnb.classList.add("active");
  }else{
    gnb.classList.remove("active");
  }
})


// 브라우저 넓이 변경 시
addEventListener("resize", () => {
  const wd = window.innerWidth;
  if(wd >= 768){
    gnb.classList.remove("active");
  }
})



// 드롭다운메뉴는 transition(css)과 active(js) 클래스 추가로