const {test}=require('node:test'), assert=require('node:assert/strict');
const {normalize,slugify}=require('../product-model');
const base={name:'Đêm Hà Nội',type:'Art Print',price:1000};
test('legacy compatible defaults',()=>{const p=normalize(base);assert.equal(p.slug,'dem-ha-noi');assert.equal(p.status,'published');assert.equal(p.stock,null)});
test('draft and extended metadata',()=>{const p=normalize({...base,status:'draft',stock:0,featured:true,comparePrice:2000,gallery:['https://example.com/a.jpg']});assert.equal(p.stock,0);assert.equal(p.status,'draft');assert.equal(p.gallery.length,1)});
test('reject invalid fields',()=>{for(const patch of [{price:-1},{stock:1.5},{comparePrice:1000},{status:'hidden'},{featured:'true'},{image:'javascript:alert(1)'},{gallery:Array(5).fill('https://example.com/a.jpg')},{year:0},{name:''}])assert.throws(()=>normalize({...base,...patch}))});
test('slug normalization',()=>assert.equal(slugify('  Đồ Án / 01! '),'do-an-01'));
