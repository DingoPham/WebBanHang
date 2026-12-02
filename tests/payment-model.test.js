'use strict';
const test=require('node:test'),a=require('node:assert/strict'),m=require('../payment-model');
const o={subtotal:640000,shipping_fee:25000,discount_amount:64000,shipping_discount:0,payment_status:'unpaid',status:'pending',payment_method:'bank'};
test('payment total and unknown legacy shipping',()=>{a.equal(m.total(o),601000);a.equal(m.total({...o,shipping_fee:null}),null)});
test('manual settlement requires exact known amount',()=>{a.equal(m.transition(o,'receive',601000),'paid');a.throws(()=>m.transition(o,'receive',600000));a.throws(()=>m.transition({...o,status:'cancelled'},'receive',601000));a.throws(()=>m.transition({...o,payment_status:'paid'},'receive',601000))});
test('refund and fulfillment guards',()=>{a.throws(()=>m.guard(o,'confirmed'));a.throws(()=>m.guard({...o,payment_status:'paid'},'cancelled'));a.equal(m.transition({...o,payment_status:'paid'},'refund',601000),'refunded');a.doesNotThrow(()=>m.guard({...o,payment_status:'refunded'},'cancelled'))});
test('bank settings and methods validation',()=>{a.equal(m.method(undefined),'cod');a.throws(()=>m.method('fake'));a.throws(()=>m.config({cod:true,bank:true,minutes:60}));a.equal(m.config({cod:true,bank:false,minutes:60}).bank,false)});
test('VietQR CRC and exact payment fields',()=>{a.equal(m.crc('123456789'),'29B1');const s=m.qr({bin:'970436',account:'1234567890'},601000,'DP0123456789ABCDEF0123');a.ok(s.includes('5406601000'));a.ok(s.includes('DP0123456789ABCDEF0123'));a.equal(s.slice(-4),m.crc(s.slice(0,-4)));a.throws(()=>m.qr({bin:'x',account:'123'},1,'x'))});
