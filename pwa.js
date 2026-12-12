'use strict';
const pwaStatus=document.createElement('button');pwaStatus.type='button';pwaStatus.textContent='Офлайн: проверка';pwaStatus.id='pwaStatus';document.querySelector('footer').append(pwaStatus);
pwaStatus.onclick=()=>message('JDC_FEM Mobile','<p>В Safari: Поделиться → На экран «Домой» → Открывать как веб-приложение. Офлайн-режим доступен после завершения кэширования. Проекты сохраняйте отдельно в файлы. Если доступна новая версия, сохраните проект и закройте все окна приложения перед повторным запуском.</p>');
if('serviceWorker' in navigator&&window.isSecureContext){
 navigator.serviceWorker.register('./sw.js').then(reg=>{const show=()=>{pwaStatus.textContent=reg.waiting?'Доступно обновление':'Офлайн: готово';};navigator.serviceWorker.ready.then(show);reg.addEventListener('updatefound',()=>{const w=reg.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)pwaStatus.textContent='Доступно обновление';});});}).catch(()=>pwaStatus.textContent='Офлайн: недоступно');
}else pwaStatus.textContent='Офлайн: нужен HTTPS';
