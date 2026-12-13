(function(){
'use strict';
function initGallery(image,id,name){
 if(!image||!id||image.dataset.galleryEnhanced==='true')return;
 var originalAlt=image.getAttribute('alt')||name||'Product photo';
 var wrapper=document.createElement('div');wrapper.className='product-photo-gallery';wrapper.setAttribute('data-product-gallery','');
 image.parentNode.insertBefore(wrapper,image);
 var stage=document.createElement('div');stage.className='product-photo-stage';
 var frame=document.createElement('div');frame.className='product-photo-frame';
 frame.appendChild(image);stage.appendChild(frame);wrapper.appendChild(stage);
 var controls=document.createElement('div');controls.className='product-photo-gallery-controls';controls.setAttribute('role','group');controls.setAttribute('aria-label','Product photo choices');
 var orig=document.createElement('button');orig.type='button';orig.textContent='Original photo';orig.setAttribute('aria-pressed','true');
 var edit=document.createElement('button');edit.type='button';edit.textContent='Edited original photo';edit.setAttribute('aria-pressed','false');
 var status=document.createElement('p');status.className='product-photo-gallery-status';status.setAttribute('aria-live','polite');status.textContent='Original photo';
 function show(edited){stage.classList.toggle('is-edited',edited);image.alt=edited?(name||originalAlt)+' — edited original photo':originalAlt;orig.setAttribute('aria-pressed',String(!edited));edit.setAttribute('aria-pressed',String(edited));status.textContent=edited?'Edited original photo':'Original photo';}
 orig.addEventListener('click',function(){show(false)});edit.addEventListener('click',function(){show(true)});controls.appendChild(orig);controls.appendChild(edit);wrapper.appendChild(controls);wrapper.appendChild(status);image.dataset.galleryEnhanced='true';
}
window.initProductPhotoGallery=initGallery;
function enhance(){var b=document.body;if(!b||!b.dataset.galleryId)return;var main=document.querySelector('main');if(!main)return;var img=main.querySelector('.product img.photo, .detail img, .photo-card img, .product img, img');if(!img)return;var name=(main.querySelector('h1')||{}).textContent||img.alt||'Product';initGallery(img,b.dataset.galleryId,name.trim());}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance,{once:true});else enhance();
})();
