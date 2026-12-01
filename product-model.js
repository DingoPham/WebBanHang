'use strict';
const types=['Art Print','Poster','Original'];
const defaults={sku:'',slug:'',comparePrice:null,stock:null,gallery:[],shortDescription:'',dimensions:'',material:'',year:null,status:'published',featured:false,seoTitle:'',seoDescription:''};
const slugify=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,100).replace(/-$/,'')||'artwork';
const validImage=v=>typeof v==='string'&&v.length<=1400000&&(!v||/^\/media\/[a-f0-9-]{36}$/.test(v)||/^https:\/\/[^\s<>"']+$/i.test(v)||/^(?:\.\/)?[\w/-]+\.(?:png|jpe?g|webp)$/i.test(v)||/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v));
function normalize(b){
 if(!b||typeof b!=='object'||Array.isArray(b))throw Error('Dữ liệu không hợp lệ');
 const p={...defaults};
 for(const [k,max] of Object.entries({name:150,description:4000,sku:80,slug:100,shortDescription:500,dimensions:150,material:150,seoTitle:70,seoDescription:160})){const v=b[k]??'';if(typeof v!=='string'||v.length>max)throw Error('Kiểm tra trường '+k);p[k]=v.trim();}
 if(!p.name||typeof b.type!=='string'||!b.type.trim()||b.type.length>100)throw Error('Tên hoặc danh mục không hợp lệ');p.type=b.type;
 for(const [k,max] of Object.entries({price:1e11,comparePrice:1e11,stock:1000000,year:9999})){const v=b[k]??null;if(k!=='price'&&v===null){p[k]=null;continue}if(!Number.isSafeInteger(v)||v<0||v>max||(k==='year'&&v<1))throw Error('Kiểm tra trường '+k);p[k]=v;}
 if(p.comparePrice!==null&&p.comparePrice<=p.price)throw Error('Giá gốc phải lớn hơn giá bán');
 p.slug=slugify(p.slug||p.name);p.status=b.status??'published';if(!['draft','published'].includes(p.status))throw Error('Trạng thái không hợp lệ');p.featured=b.featured??false;if(typeof p.featured!=='boolean')throw Error('Featured không hợp lệ');
 p.image=b.image??'';p.gallery=b.gallery??[];if(!validImage(p.image)||!Array.isArray(p.gallery)||p.gallery.length>4||p.gallery.some(v=>!v||!validImage(v)))throw Error('Ảnh không hợp lệ (tối đa 4 ảnh phụ)');return p;
}
module.exports={normalize,defaults,slugify,validImage};
