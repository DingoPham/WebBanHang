'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),{phoneKey,identity,profile,dates}=require('../customer-model');
test('Vietnam phone normalization',()=>{assert.equal(phoneKey('+84 912-345-678'),'0912345678');assert.equal(phoneKey('84912345678'),'0912345678')});
test('conservative identity distinguishes conflicting names and emails',()=>{const a={name:' A ',phone:'0912345678',email:'a@x.vn'};assert.equal(identity(a),identity({name:'a',phone:'+84912345678',email:'A@X.VN'}));assert.notEqual(identity(a),identity({...a,name:'B'}));assert.notEqual(identity(a),identity({...a,email:'b@x.vn'}))});
test('profile validation and tag deduplication',()=>{const p={name:'A',phone:'0912345678',tags:['VIP','VIP']};assert.deepEqual(profile(p).tags,['VIP']);assert.throws(()=>profile({...p,phone:'abc'}));assert.throws(()=>profile({...p,tags:['x'.repeat(51)]}))});
test('calendar date range validation',()=>{assert.deepEqual(dates('2026-12-01','2026-12-01'),['2026-12-01','2026-12-01']);assert.throws(()=>dates('2026-02-30','2026-03-01'));assert.throws(()=>dates('2024-01-01','2026-01-01'));assert.throws(()=>dates('2026-12-02','2026-12-01'))});
