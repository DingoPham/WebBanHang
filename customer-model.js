'use strict';
const {field,fail}=require('./order-model');
function phoneKey(v){const s=String(v||'').replace(/[ ()-]/g,'');if(/^\+84[0-9]{9}$/.test(s))return '0'+s.slice(3);if(/^84[0-9]{9}$/.test(s))return '0'+s.slice(2);return s}
function identity(c){return JSON.stringify([phoneKey(c.phone),String(c.name||'').trim().replace(/\s+/g,' ').toLowerCase(),String(c.email||'').trim().toLowerCase()])}
function profile(b){const name=field(b.name,150,true),phone=field(b.phone,30,true),email=field(b.email||'',254),city=field(b.city||'',100),address=field(b.address||'',500),note=field(b.note||'',2000);if(!/^\+?[0-9 ()-]{8,25}$/.test(phone)||phone.replace(/\D/g,'').length<8||email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))fail('Điện thoại hoặc email không hợp lệ');if(!Array.isArray(b.tags)||b.tags.length>20)fail('Tag không hợp lệ');return {name,phone,email,city,address,note,tags:[...new Set(b.tags.map(t=>field(t,50,true)))]}}
function dates(from,to){for(const v of [from,to])if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v)fail('Ngày không hợp lệ');const days=(Date.parse(to)-Date.parse(from))/86400000;if(days<0||days>366)fail('Khoảng ngày tối đa 367 ngày');return [from,to]}
module.exports={phoneKey,identity,profile,dates};
