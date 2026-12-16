import test from 'node:test';
import assert from 'node:assert/strict';
import {tables,slotTime,validSlot,findFreeTable,suggestSlot,demoReservations,upcomingFriday} from '../src/lib/domain.ts';
const now=slotTime('2026-12-16','10:00');
const friday=upcomingFriday(now);
test('Friday at 19:00 seats four at Table 4',()=>{assert.equal(friday,'2026-12-18');assert.equal(findFreeTable(friday,'19:00',4,demoReservations(now),now)?.number,4)});
test('all tables occupied at 12:00 and alternative at 13:30',()=>{const busy=demoReservations(now);assert.equal(findFreeTable(friday,'12:00',4,busy,now),undefined);assert.deepEqual(suggestSlot(friday,'12:00',4,busy,now),{date:friday,time:'13:30'})});
test('overlap and cancellation',()=>{const t=tables.find(x=>x.number===4);const b={date:friday,time:'19:00',table:t,status:'confirmed'};assert.equal(findFreeTable(friday,'19:30',4,[b],now)?.number,5);assert.equal(findFreeTable(friday,'19:30',4,[{...b,status:'cancelled'}],now)?.number,4)});
test('capacity and validation',()=>{assert.equal(findFreeTable(friday,'19:00',8,[],now)?.seats,8);assert.ok(validSlot(friday,'19:15',4,now));assert.ok(validSlot('2026-02-30','19:00',4,now));assert.ok(validSlot('2026-12-15','19:00',4,now));assert.ok(validSlot(friday,'22:00',4,now));assert.ok(validSlot(friday,'19:00',9,now));});

import {orderItems,orderTotal,createBooking,kitchenTicket,displayKitchenTime,canPreOrder} from '../src/lib/domain.ts';
import {menu} from '../src/lib/menu.ts';
const selected={date:friday,time:'19:00',guests:4,table:tables.find(t=>t.number===4)};
const customer={name:'Demo Guest',phone:'+998 90 123 45 67'};
const items=orderItems({plov:1,salad:2},menu);
test('cart, kitchen timing and confirmation',()=>{
 assert.equal(orderTotal(items),75000);
 const result=createBooking(selected,customer,items,[],'SRK-TEST',now);
 assert.equal(result.booking?.status,'confirmed');
 assert.equal(displayKitchenTime(result.booking.preOrder.kitchenStart),'18:00');
 assert.deepEqual(kitchenTicket(result.booking.preOrder).items,[{name:'Plov',quantity:1},{name:'Achichuk salad',quantity:2}]);
});
test('late food, invalid customer, double booking and table only',()=>{
 const late=slotTime(friday,'18:00');
 assert.equal(canPreOrder(selected,late),false);
 assert.ok(createBooking(selected,customer,items,[],'SRK-1',late).error);
 assert.ok(createBooking(selected,{name:'',phone:'x'},items,[],'SRK-2',now).error);
 assert.ok(createBooking(selected,customer,items,[{...selected,status:'confirmed'}],'SRK-3',now).error);
 assert.equal(createBooking(selected,customer,[],[],'SRK-4',late).booking?.preOrder,undefined);
 assert.equal(canPreOrder(selected,slotTime(friday,'17:00')),true);
});
