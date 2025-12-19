(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))e(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&e(o)}).observe(document,{childList:!0,subtree:!0});function s(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function e(t){if(t.ep)return;t.ep=!0;const a=s(t);fetch(t.href,a)}})();const l=async()=>{let i="";try{i=(await(await fetch("http://localhost:5001/menu")).json()).map(e=>e.dropdown.length>0?`<div class="w-fit h-full px-1 leading-10 group relative"><a class="capitalize block w-fit px-1 duration-200 hover:bg-neutral-600 h-full " href=${e.link}>${e.title}</a>
          <div class='w-[250px] h-[300px] hidden z-20 bg-neutral-800/90 group-hover:flex transition-all duration-300  absolute left-0 top-10 flex flex-col flex-wrap gap-2 '>
          <div class='w-full h-fit  flex flex-col  text-black/80 '>${e.dropdown.map(t=>`<span class='duration-200 transition-all hover:bg-neutral-200'>${t.title}</span>`).join(" ")}
          </div>
          </div>
          </div>`:`<div class="w-fit h-full px-1 leading-10"><a class="capitalize block w-fit px-1 duration-200 hover:bg-neutral-600 h-full " href=${e.link}>${e.title}</a></div>`)}catch(r){console.log(r.message)}document.querySelector(".menuDesktop").innerHTML=i.join(" ")},n=async()=>{let i="";try{i=(await(await fetch("http://localhost:5001/slider")).json()).map(e=>`  <div class="swiper-slide  rounded-2xl"><img src=${e.image}  /></div>`)}catch(r){console.log(r.message)}document.querySelector(".swiper-wrapper").innerHTML=i.join(" ")},c=async()=>{let i="";try{i=(await(await fetch("http://localhost:5001/products")).json()).map(e=>`<div class="card bg-base-100 w-[40%] min-h-[500px] shadow-sm gap-3">
  <figure>
    <img
      src=${e.image}
      class='w-[250px] h-[250px] pt-2 object-contain'
      alt="Shoes" />
  </figure>
  <div class=" w-[90%] mx-auto p-[15px]">
    <h2 class="card-title">
     ${e.title}
      <div class="badge badge-secondary">NEW</div>
    </h2>
    <p class='text-justify line-clamp-5'>${e.description}</p>
    <div class="card-actions mt-2 pt-2 justify-end">
      <div class="badge badge-outline badge-success">rate : ${e.rating.rate}</div>
      <div class="badge badge-outline badge-secondary">count : ${e.rating.count}</div>
    </div>
    <a href='#' class='btn btn-info'>read-more!</a>
  </div>
</div>`)}catch(r){console.log(r.message)}document.querySelector(".products").innerHTML=i.join(" ")};function d(){new Swiper(".mySwiper",{navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"},pagination:{el:".swiper-pagination"},loop:!0})}async function u(){await l(),await n(),await c(),d()}u();
